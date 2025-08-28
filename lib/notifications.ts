// import * as Notifications from 'expo-notifications';
// import * as Device from 'expo-device';
// import { Alert } from 'react-native';

// export async function requestNotificationPermission() {
//     if (!Device.isDevice) {
//         Alert.alert('Notifications only work on physical devices.');
//         return false;
//     }

//     const { status: existingStatus } = await Notifications.getPermissionsAsync();
//     let finalStatus = existingStatus;

//     if (existingStatus !== 'granted') {
//         const { status } = await Notifications.requestPermissionsAsync();
//         finalStatus = status;
//     }

//     return finalStatus === 'granted';
// }

// export async function scheduleNotificationAt(date: Date, title: string, body: string) {
//     return Notifications.scheduleNotificationAsync({
//         content: { title, body },
//         trigger: date,
//     });
// }
