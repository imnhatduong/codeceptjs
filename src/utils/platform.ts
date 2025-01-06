import { Dimensions, Platform } from 'react-native';

export enum PLATFORM_TYPE {
  IOS = 'ios',
  ANDROID = 'android',
}

// The function check platform
export const isIOS = () => Platform.OS === PLATFORM_TYPE.IOS;
export const isAndroid = () => Platform.OS === PLATFORM_TYPE.ANDROID;

export const SCREEN_WIDTH: number = Dimensions.get('window').width;
export const SCREEN_HEIGHT: number = Dimensions.get('window').height;
