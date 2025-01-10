import { tokens } from './metrics';

export const darkTheme = {
  dark: {
    background: tokens.color.primary,
    backgroundOverlay: tokens.color.blackTranslucent,
    color: tokens.color.secondary,

    /** Border */
    borderPrimary: tokens.color.green70,

    /** Shadow */
    shadowPrimary: tokens.color.black10,
  },

  /** Text theme */
  dark_Text: {
    color: tokens.color.white10,
    reversalColor: tokens.color.black10,
    primaryColor: tokens.color.green30,
    secondaryColor: tokens.color.green90,
    successColor: tokens.color.green10,
    errorColor: tokens.color.red20,
    warningColor: tokens.color.orange20,
    placeholderColor: tokens.color.black50,
    inactiveColor: tokens.color.black60,
  },

  /** Button theme */
  dark_Button: {
    /** Primary */
    primaryBackground: tokens.color.white10,
    primaryBackgroundPress: tokens.color.black60,
    primaryBackgroundDisabled: tokens.color.green70,

    /** Secondary */
    secondaryBackground: tokens.color.green40,
    secondaryBackgroundPress: tokens.color.green60,
    secondaryBackgroundDisabled: tokens.color.green70,

    /** Outline */
    outlineBackground: tokens.color.green80,
    outlineBackgroundPress: tokens.color.green60,
    outlineBackgroundDisabled: tokens.color.green70,
  },

  /** Button Text theme */
  dark_ButtonText: {
    /** Primary */
    primaryColor: tokens.color.green30,
    primaryColorPress: tokens.color.green60,
    primaryColorDisabled: tokens.color.black60,

    /** Secondary */
    secondaryColor: tokens.color.white10,
    secondaryColorPress: tokens.color.black50,
    secondaryColorDisabled: tokens.color.black60,
  },

  /** Input Field theme */
  dark_InputField: {
    color: tokens.color.white10,
    placeholderColor: tokens.color.black50,
    borderColor: tokens.color.green70,
    backgroundColor: tokens.color.green80,

    /** Error */
    errorBorderColor: tokens.color.red20,
    errorBackgroundColor: tokens.color.red30,
  },

  /** Pin Input theme */
  dark_PinInput: {
    dimension: tokens.space['13'],
    backgroundColor: tokens.color.green80,
    borderColor: tokens.color.green70,
    borderColorActive: tokens.color.green20,

    /** Disabled */
    backgroundColorDisabled: tokens.color.black50,

    /** Error */
    errorBorderColor: tokens.color.red20,
    errorBackgroundColor: tokens.color.red30,
  },

  /** Link theme */
  dark_Link: {
    color: tokens.color.green90,
  },
};
