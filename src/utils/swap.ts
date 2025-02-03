import {
  CompletedRoute,
  StepAction,
  TxStatus,
  QuoteStatus,
  Quote,
  ExtendedCompletedRoute,
  AssetDetailsResult,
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
  limitDecimals,
} from './formatting';
import { MIN_SOL_BALANCE } from '@defi-app/sdk/services/Account/constants';
import { groupBy, partition, sumBy, uniqBy } from '@/utils';
import { NodeType, StepNode, TerminalNode } from '@/interfaces';

export const getReadOnlyValue = (swapDetail?: Quote | null) => {
  const amount = swapDetail?.destinationAmountAfterFee || 0;
  return Number(amount) > 0 ? limitDecimals(amount, 6) : '';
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
  selectedToken?: AssetDetailsResult;
  quote?: Quote | null;
}) => {
  if (readOnly && quote) {
    return limitDecimals(quote.destinationAmountAfterFeeUsd, 6);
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

export const getStepStatus = (step: StepNode) => {
  const amount = step.amount || 0;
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

export const createHierarchy = (allRouteStatuses: ExtendedCompletedRoute[]) => {
  const routeStatuses = allRouteStatuses.filter(
    route => route.steps.length > 0,
  );
  const gluedTransferRoute = routeStatuses.find(
    route => route.routeType === 'TRANSFER_FROM',
  );

  const getParentRoute = (route: ExtendedCompletedRoute) => {
    if (route.routeType === 'TRANSFER_FROM') return null;
    if (gluedTransferRoute) {
      return gluedTransferRoute;
    }
    return null;
  };
  const routesByParent = groupBy(
    routeStatuses,
    route => getParentRoute(route)?.routeId || 'root',
  );

  const [nonFeeRoutes, feeRoutes] = partition(
    routeStatuses,
    route => route.routeType !== 'FEE',
  );
  const rootRoutes = routeStatuses.filter(route => !getParentRoute(route));
  const sourceAmount = sumBy(rootRoutes, routeStatus => {
    return routeStatus.sourceAsset.amount;
  });

  const routesByToken = groupBy(
    nonFeeRoutes,
    route => route.destinationAsset.id || route.destinationAsset.symbol,
  );

  const feeRoutesByToken = groupBy(
    feeRoutes,
    route => route.destinationAsset.id || route.destinationAsset.symbol,
  );

  // We want separate terminal nodes so if the fee token is the same as the output token it doesn't show the fee as
  // going to the same output
  const terminalNodes = [
    ...Object.entries(routesByToken),
    ...Object.entries(feeRoutesByToken),
  ].map(([, groupedRoutes]): TerminalNode => {
    const outputToken = groupedRoutes[0].destinationAsset;
    const outputTokenAddress =
      groupedRoutes[0].steps.at(-1)?.destinationAsset.address;
    const outputAmount = sumBy(
      groupedRoutes,
      route => route.destinationAsset.amount,
    );
    return {
      nodeType: 'terminal',
      amount: outputAmount.toString(),
      chainId: groupedRoutes[0].destinationChainId,
      tokenAddress: outputTokenAddress,
      tokenSymbol: outputToken?.symbol,
      token: outputToken,
      isFeeTerminal: groupedRoutes[0].routeType === 'FEE',
      children: [],
    };
  });

  const treeificate = (routeStatus: ExtendedCompletedRoute): NodeType => {
    const isRouteFee = routeStatus.routeType === 'FEE';
    const lastStep = routeStatus.steps.at(-1)!;
    const terminalNode = terminalNodes.find(
      node =>
        (node.token?.id === lastStep.destinationAsset.id ||
          node.tokenSymbol === lastStep.destinationAsset.symbol) &&
        isRouteFee === node.isFeeTerminal,
    );

    if (!terminalNode) {
      throw new Error('Terminal node not found');
    }

    const childRoutes: ExtendedCompletedRoute[] | undefined =
      routesByParent[routeStatus.routeId];

    const children = childRoutes?.map(treeificate);

    return routeStatus.steps.reduceRight<NodeType>(
      (prevNode, stepInfo, index) => ({
        routeId: routeStatus.routeId,
        routeStepIndex: index,
        nodeType: 'step',
        ...(index === 0 && {
          amount: routeStatus.sourceAsset.amount,
        }),
        ...stepInfo,
        children: (() => {
          // For the glued flow and other possible dependent routes, the children get linked to the terminal instead of
          // this route
          if (prevNode === terminalNode && children) {
            return children;
          }
          return [prevNode];
        })(),
      }),
      terminalNode,
    );
  };

  const rootNode: NodeType = {
    nodeType: 'root',
    amount: sourceAmount.toString(),
    tokenSymbol: rootRoutes[0].sourceAsset.symbol,
    token: rootRoutes[0].sourceAsset,
    chainId: rootRoutes[0].sourceChainId,
    children: rootRoutes.map(treeificate),
  };

  const getChildren = (node: NodeType) => {
    return node.children;
  };

  return {
    root: rootNode,
    terminal: terminalNodes[0],
    getChildren,
  };
};
