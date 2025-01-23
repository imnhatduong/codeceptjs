import { AssetDetail } from '@/interfaces';

import {
  CompletedRoute,
  StepAction,
  TxStatus,
  QuoteStatus,
  Quote,
  ExtendedCompletedRoute,
} from '@defi-app/sdk';
import { ExtendedCompletedStep } from '@defi-app/sdk/services/Account/types';
import { QuoteExecutionError } from '@defi-app/sdk/services/ExecutionClient/execution-client';
import {
  DefiAppError,
  DefiAppErrorCodes,
  ExecutionErrorCodes,
} from '@defi-app/sdk/utils/error-handling';
import {
  formatCapitalize,
  formatCurrency,
  formatQuantity,
  formatTextList,
} from './formatting';
import { MIN_SOL_BALANCE } from '@defi-app/sdk/services/Account/constants';
import { uniqBy } from '@/utils';

export const getReadOnlyValue = (swapDetail?: Quote | null) => {
  const amount = swapDetail?.destinationAmountAfterFee || 0;
  return Number(amount) > 0 ? formatQuantity(amount) : '';
};

export const getHintValue = ({
  showUSD,
  inputValue,
  readOnly,
  selectedToken,
  quote,
}: {
  showUSD: boolean;
  inputValue: string | number;
  readOnly: boolean;
  selectedToken?: AssetDetail;
  quote?: Quote | null;
}) => {
  if (readOnly && quote) {
    return (quote.destinationAmountBeforeFeeUsd || 0) - (quote.feeInUsd || 0);
  }

  if (Number(inputValue) > 0) {
    return showUSD
      ? Number(inputValue) / (selectedToken?.marketData.currentPriceUsd ?? 0)
      : Number(inputValue) * (selectedToken?.marketData.currentPriceUsd ?? 0);
  }

  return 0;
};

function convertActionToEnglish(action: StepAction) {
  switch (action) {
    // case StepAction.FEE: {
    //   return 'Paying fee';
    // }
    case StepAction.SWAP: {
      return 'Swapping';
    }
    case StepAction.CROSS_SWAP: {
      return 'Swapping and bridging';
    }
    case StepAction.TRANSFER: {
      return 'Transferring';
    }
    case StepAction.CROSS_TRANSFER: {
      return 'Bridging';
    }
  }
}

export const FAILED_TEXT = 'Failed';

export function getCurrentRouteStatus(
  routeStatuses: (Pick<CompletedRoute, 'routeType'> & {
    steps: Pick<ExtendedCompletedStep, 'action' | 'status'>[];
  })[],
) {
  const ongoingActions = new Set<string>();

  if (routeStatuses.length === 0) {
    return 'Waiting for routes';
  }

  const actions = new Set(
    routeStatuses.flatMap(routeStatus =>
      routeStatus.steps.map(step => step.status),
    ),
  );
  if (actions.has(TxStatus.FAILED)) {
    return FAILED_TEXT;
  }

  if (actions.size === 1) {
    const everyStatus = Array.from(actions)[0];
    switch (everyStatus) {
      case TxStatus.SUCCESS: {
        return 'Completed';
      }
      case TxStatus.WAITING: {
        return 'Waiting';
      }
      case TxStatus.PENDING: {
        // If it is pending, we want to show the ongoing action
        break;
      }
      default: {
        return everyStatus;
      }
    }
  }

  for (const routeStatus of routeStatuses) {
    // Skip fee routes
    if (routeStatus.routeType === 'FEE') continue;
    for (const step of routeStatus.steps) {
      if (step.status === TxStatus.PENDING) {
        ongoingActions.add(convertActionToEnglish(step.action));
        // We only want to show one ongoing action per route
        break;
      }
    }
  }

  return formatCapitalize(formatTextList(Array.from(ongoingActions)));
}

export const getStepStatus = (amount: number, step: ExtendedCompletedStep) => {
  const formattedAmount = formatQuantity(amount);
  const defaultLine1 = `${formattedAmount} ${step.sourceAsset?.symbol}`;
  let stepStatus: { line1: string; line2?: string; icon?: string } = {
    line1: defaultLine1,
  };

  switch (step.action) {
    case StepAction.CROSS_TRANSFER: {
      switch (step.status) {
        case TxStatus.WAITING: {
          stepStatus = {
            line1: 'Bridge',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        case TxStatus.INITIALIZED:
        case TxStatus.PENDING: {
          stepStatus = {
            line1: 'Bridging',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        case TxStatus.SUCCESS: {
          stepStatus = { line1: 'Bridge', line2: '' };
          break;
        }
        case TxStatus.FAILED: {
          stepStatus = {
            line1: 'Bridge failed',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        default: {
          stepStatus = { line1: 'Bridge', line2: step.status };
          break;
        }
      }

      break;
    }

    case StepAction.TRANSFER: {
      switch (step.status) {
        case TxStatus.WAITING: {
          stepStatus = { line1: 'Transfer' };
          break;
        }
        case TxStatus.INITIALIZED:
        case TxStatus.PENDING: {
          stepStatus = { line1: 'Transferring' };
          break;
        }
        case TxStatus.SUCCESS: {
          stepStatus = {
            line1: 'Transfer',
            line2: '',
          };
          break;
        }
        case TxStatus.FAILED: {
          stepStatus = {
            line1: 'Transfer failed',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        default: {
          stepStatus = { line1: 'Transfer', line2: step.status };
          break;
        }
      }

      break;
    }
    case StepAction.SWAP: {
      switch (step.status) {
        case TxStatus.WAITING: {
          stepStatus = {
            line1: 'Swap',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        case TxStatus.INITIALIZED:
        case TxStatus.PENDING: {
          stepStatus = {
            line1: 'Swapping',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        case TxStatus.SUCCESS: {
          stepStatus = { line1: 'Swap', line2: '' };
          break;
        }
        case TxStatus.FAILED: {
          stepStatus = {
            line1: 'Swap failed',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        default: {
          stepStatus = {
            line1: 'Swap',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
      }

      break;
    }
    case StepAction.CROSS_SWAP: {
      switch (step.status) {
        case TxStatus.WAITING: {
          stepStatus = {
            line1: 'Swap and bridge',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        case TxStatus.INITIALIZED:
        case TxStatus.PENDING: {
          stepStatus = {
            line1: 'Swapping and bridging',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        case TxStatus.SUCCESS: {
          stepStatus = { line1: 'Swap and bridge', line2: '' };
          break;
        }
        case TxStatus.FAILED: {
          stepStatus = {
            line1: 'Swap and bridge failed',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
        default: {
          stepStatus = {
            line1: 'Swap and bridge',
            line2: step.protocol.name,
            icon: step.protocol.logoURI,
          };
          break;
        }
      }
    }
  }

  return stepStatus;
};

export function getQuoteStatusMessage(quoteStatus: QuoteStatus): string | null {
  switch (quoteStatus) {
    case QuoteStatus.INSUFFICIENT_SOURCE: {
      return 'Insufficient balance';
    }
    case QuoteStatus.INSUFFICIENT_SOL_BALANCE_ON_DESTINATION: {
      return `Insufficient SOL balance in destination wallet (make sure it has at least ${MIN_SOL_BALANCE} SOL)`;
    }
    case QuoteStatus.INSUFFICIENT_FEE: {
      return 'The fee/gas cost is too high';
    }

    // These are handled by the address setup step
    case QuoteStatus.MISSING_SVM_ADDRESS:
    case QuoteStatus.MISSING_EVM_ADDRESS: {
      return null;
    }

    // These should not be possible
    case QuoteStatus.COMPLETED:
    case QuoteStatus.CONFIRMED:
    case QuoteStatus.CREATED:
    case QuoteStatus.PROCESSING: {
      return null;
    }

    // I don't think this can happen, to have failed it must have been attempted which would require a quote ID
    case QuoteStatus.FAILED: {
      return 'Swap failed';
    }

    default: {
      return `Failed to get quote (${quoteStatus})`;
    }
  }
}

export const getRouteProviders = (quote?: Quote | null, maxProviders = 3) => {
  if (!quote) {
    return {
      uniqueProviders: [],
      providersText: '',
    };
  }

  const uniqueProviders = uniqBy(
    quote.providers,
    provider => provider?.provider.name,
  ).filter(provider => provider?.provider.name !== 'Transfer');

  const providersText = `${uniqueProviders
    .slice(0, maxProviders)
    .map(provider => provider?.provider.name)
    .join(
      ', ',
    )}${uniqueProviders.length > maxProviders ? `, +${uniqueProviders.length - maxProviders} more` : ''}`;

  return {
    uniqueProviders,
    providersText,
  };
};

export const getRouteFees = (quote?: Quote | null) => {
  if (!quote) {
    return {
      totalLowerBound: 0,
      totalUpperBound: 0,
      totalLowerBoundFormatted: '0',
      totalUpperBoundFormatted: '0',
      textContent: '0',
    };
  }

  const defiAppFee = 0;
  const gasFee = quote.feeInUsd;
  const providerFee = quote.providerFeeUsd;

  const subtotal = defiAppFee + gasFee + providerFee;

  const slippageLowerBound = 0;
  const slippageUpperBound =
    quote.destinationAmountBeforeFeeUsd -
    quote.destinationAmountMinBeforeFeeUsd;

  const totalLowerBound = subtotal + slippageLowerBound;
  const totalUpperBound = subtotal + slippageUpperBound;

  const totalLowerBoundFormatted = formatCurrency(totalLowerBound, 'USD');
  const totalUpperBoundFormatted = formatCurrency(totalUpperBound, 'USD');

  const textRange =
    totalLowerBoundFormatted === totalUpperBoundFormatted
      ? totalLowerBoundFormatted
      : `${totalLowerBoundFormatted} - ${totalUpperBoundFormatted}`;

  return {
    totalLowerBound,
    totalUpperBound,
    totalLowerBoundFormatted,
    totalUpperBoundFormatted,
    textRange,
  };
};

export enum SwapErrorType {
  SINGLE_FAIL = 'SINGLE_FAIL',
  SLIPPAGE = 'SLIPPAGE',
  MULTIPLE_FAILS = 'MULTIPLE_FAILS',
  ROUTING_FAIL = 'ROUTING_FAIL',
  RATE_LIMIT_FAIL = 'RATE_LIMIT_FAIL',
  ORDER_EXPIRED = 'ORDER_EXPIRED',
  DEFAULT = 'DEFAULT',
}

export function swapErrorClassification(
  failedStep: ExtendedCompletedStep | Error | undefined,
): SwapErrorType | null {
  if (!failedStep) return null;

  // const errorMessage = failedStep.error?.message?.toLowerCase() || '';
  const errorCode =
    'error' in failedStep
      ? failedStep.error?.code
      : (failedStep as DefiAppError).code;

  if (
    errorCode === ExecutionErrorCodes.SLIPPAGE_EXCEEDS_THRESHOLD ||
    errorCode === ExecutionErrorCodes.SLIPPAGE_THRESHOLD_BREACHED ||
    (failedStep instanceof QuoteExecutionError &&
      failedStep.message.includes('Slippage exceeds threshold'))
  ) {
    return SwapErrorType.SLIPPAGE;
  }

  if (errorCode === ExecutionErrorCodes.ORDER_EXPIRED) {
    return SwapErrorType.ORDER_EXPIRED;
  }

  if (
    errorCode === DefiAppErrorCodes.ROUTE_NOT_FOUND ||
    errorCode === DefiAppErrorCodes.FEE_ROUTE_NOT_FOUND
  ) {
    return SwapErrorType.ROUTING_FAIL;
  }

  if (errorCode === ExecutionErrorCodes.PROVIDER_RATE_LIMIT_EXCEEDED) {
    return SwapErrorType.RATE_LIMIT_FAIL;
  }

  return SwapErrorType.DEFAULT;
}

export function getRouteChains(routes: ExtendedCompletedRoute[]) {
  return Array.from(
    new Set(
      routes.flatMap(route => [
        route.sourceChainId,
        route.destinationChainId,
        ...route.steps.map(step => step.chainId),
      ]),
    ),
  );
}
