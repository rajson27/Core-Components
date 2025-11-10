import React from 'react';
import {ActivityIndicator, StyleSheet} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => (
  <SafeAreaProvider>
  <SafeAreaView style={[styles.container, styles.horizontal]}>
  <ActivityIndicator />
  <ActivityIndicator size="large" />
  <ActivityIndicator size="small" color="#0000ff" />
  <ActivityIndicator size="large" color="#00ff00" />
  </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
},
horizontal: {
flexDirection: 'row',
justifyContent: 'space-around',
padding: 10,
 },
});

export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, Button, View, Text, Alert} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const Separator = () => <View style={styles.separator} />;

// const App = () => (
// <SafeAreaProvider>
// <SafeAreaView style={styles.container}>
// <View>
// <Text style={styles.title}>
// The title and onPress handler are required. It is recommended to set
// accessibilityLabel to help make your app usable by everyone.
// </Text>
// <Button
// title="Press me"
// onPress={() => Alert.alert('Simple Button pressed')}
// />
// </View>
// <Separator />
// <View>
// <Text style={styles.title}>
// Adjust the color in a way that looks standard on each platform. On iOS, the color prop controls the color of the text. On Android, the color adjusts the background color of the button.
//   </Text>
//   <Button
//   title="Press me"
//   color="#f194ff"
//   onPress={() => Alert.alert('Button with adjusted color pressed')}
//   />
//   </View>
//   <Separator />
//   <View>
//   <Text style={styles.title}>
//   All interaction for the component are disabled.
//   </Text>
//   <Button
//   title="Press me"
//   disabled
//   onPress={() => Alert.alert('Cannot press this one')}
//   />
//   </View>
//   <Separator />
//   <View>
//   <Text style={styles.title}>
//    This layout strategy lets the title define the width of the button.
//   </Text>
//   <View style={styles.fixToText}>
//   <Button
//   title="Left button"
//   onPress={() => Alert.alert('Left button pressed')}
//   />
//    <Button
//    title="Right button"
//    onPress={() => Alert.alert('Right button pressed')}
//   />
//   </View>
//   </View>
//   </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
// container: {
// flex: 1,
// justifyContent: 'center',
// marginHorizontal: 16,
// },
// title: {
// textAlign: 'center',
// marginVertical: 8,
// },
// fixToText: {
// flexDirection: 'row',
// justifyContent: 'space-between',
// },
// separator: {
// marginVertical: 8,
// borderBottomColor: '#737373',
// borderBottomWidth: StyleSheet.hairlineWidth,
// },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {View, FlatList, StyleSheet, Text, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const DATA = [
//   {
//     id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
//     title: 'First Item',
//   },
//   {
//     id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
//     title: 'Second Item',
//   },
//   {
//     id: '58694a0f-3da1-471f-bd96-145571e29d72',
//     title: 'Third Item',
//   },
// ];

// type ItemProps = {title: string};

// const Item = ({title}: ItemProps) => (
//   <View style={styles.item}>
//     <Text style={styles.title}>{title}</Text>
//   </View>
// );

// const App = () => (
//  <SafeAreaProvider>
//  <SafeAreaView style={styles.container}>
//  <FlatList
//   data={DATA}
//   renderItem={({item}) => <Item title={item.title} />}
//   keyExtractor={item => item.id}
//   />
//  </SafeAreaView>
//  </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
// container: {
// flex: 1,
// marginTop: StatusBar.currentHeight || 0,
//},
// item: {
// backgroundColor: '#f9c2ff',
// padding: 20,
//  marginVertical: 8,
//  marginHorizontal: 16,
// },
// title: {
// fontSize: 32,
// },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {Image, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   tinyLogo: {
//     width: 50,
//     height: 50,
//   },
//   logo: {
//     width: 66,
//     height: 58,
//   },
// });

// const DisplayAnImage = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container}>
//       <Image
//   style={styles.tinyLogo}
//   source={{
//     uri: 'https://reactnative.dev/img/tiny_logo.png'
//   }}
// />
//       <Image
//         style={styles.logo}
//         source={{
//           uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
//         }}
//       />
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// export default DisplayAnImage;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {ImageBackground, StyleSheet, Text} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const image = {uri: 'data:image/jpeg;base64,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'};
// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container} edges={['left', 'right']}>
//       <ImageBackground source={image} resizeMode="cover" style={styles.image}>
//         <Text style={styles.text}>Cars</Text>
//       </ImageBackground>
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   image: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   text: {
//     color: 'white',
//     fontSize: 42,
//     lineHeight: 84,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     backgroundColor: '#000000c0',
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {
//   View,
//   KeyboardAvoidingView,
//   TextInput,
//   StyleSheet,
//   Text,
//   Platform,
//   TouchableWithoutFeedback,
//   Button,
//   Keyboard,
// } from 'react-native';

// const KeyboardAvoidingComponent = () => {
//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={styles.container}>
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <Text style={styles.header}>Header</Text>
//           <TextInput placeholder="Username" style={styles.textInput} />
//           <View style={styles.btnContainer}>
//             <Button title="Submit" onPress={() => null} />
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   inner: {
//     padding: 24,
//     flex: 1,
//     justifyContent: 'space-around',
//   },
//   header: {
//     fontSize: 36,
//     marginBottom: 48,
//   },
//   textInput: {
//     height: 40,
//     borderColor: '#000000',
//     borderBottomWidth: 1,
//     marginBottom: 36,
//   },
//   btnContainer: {
//     backgroundColor: 'white',
//     marginTop: 12,
//   },
// });

// export default KeyboardAvoidingComponent;

// -----------------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {Alert, Modal, StyleSheet, Text, Pressable, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.centeredView}>
//         <Modal
//           animationType="slide"
//           transparent={true}
//           visible={modalVisible}
//           onRequestClose={() => {
//             Alert.alert('Modal has been closed.');
//             setModalVisible(!modalVisible);
//           }}>
//           <View style={styles.centeredView}>
//             <View style={styles.modalView}>
//               <Text style={styles.modalText}>Hello World!</Text>
//               <Pressable
//                 style={[styles.button, styles.buttonClose]}
//                 onPress={() => setModalVisible(!modalVisible)}>
//                 <Text style={styles.textStyle}>Hide Modal</Text>
//               </Pressable>
//             </View>
//           </View>
//         </Modal>
//         <Pressable
//           style={[styles.button, styles.buttonOpen]}
//           onPress={() => setModalVisible(true)}>
//           <Text style={styles.textStyle}>Show Modal</Text>
//         </Pressable>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   centeredView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalView: {
//     margin: 20,
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 35,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   button: {
//     borderRadius: 20,
//     padding: 10,
//     elevation: 2,
//   },
//   buttonOpen: {
//     backgroundColor: '#F194FF',
//   },
//   buttonClose: {
//     backgroundColor: '#2196F3',
//   },
//   textStyle: {
//     color: 'white',
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   modalText: {
//     marginBottom: 15,
//     textAlign: 'center',
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {Pressable, StyleSheet, Text, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [timesPressed, setTimesPressed] = useState(0);

//   let textLog = '';
//   if (timesPressed > 1) {
//     textLog = timesPressed + 'x onPress';
//   } else if (timesPressed > 0) {
//     textLog = 'onPress';
//   }

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <Pressable
//           onPress={() => {
//             setTimesPressed(current => current + 1);
//           }}
//           style={({pressed}) => [
//             {
//               backgroundColor: pressed ? 'rgb(210, 230, 255)' : 'white',
//             },
//             styles.wrapperCustom,
//           ]}>
//           {({pressed}) => (
//             <Text style={styles.text}>{pressed ? 'Pressed!' : 'Press Me'}</Text>
//           )}
//         </Pressable>
//         <View style={styles.logBox}>
//           <Text testID="pressable_press_console">{textLog}</Text>
//         </View>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   text: {
//     fontSize: 16,
//   },
//   wrapperCustom: {
//     borderRadius: 8,
//     padding: 6,
//   },
//   logBox: {
//     padding: 20,
//     margin: 10,
//     borderWidth: StyleSheet.hairlineWidth,
//     borderColor: '#f0f0f0',
//     backgroundColor: '#f9f9f9',
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {RefreshControl, ScrollView, StyleSheet, Text} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [refreshing, setRefreshing] = React.useState(false);

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <ScrollView
//           contentContainerStyle={styles.scrollView}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }>
//           <Text>Pull down to see RefreshControl indicator</Text>
//         </ScrollView>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollView: {
//     flex: 1,
//     backgroundColor: 'pink',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, Text, ScrollView, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <ScrollView style={styles.scrollView}>
//         <Text style={styles.text}>
//        Good day to all people!
//         </Text>
//       </ScrollView>
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: StatusBar.currentHeight,
//   },
//   scrollView: {
//     backgroundColor: 'pink',
//   },
//   text: {
//     fontSize: 42,
//     padding: 12,
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, Text, View, SectionList, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const DATA = [
//   {
//     title: 'Main dishes',
//     data: ['Pizza', 'Burger', 'Risotto'],
//   },
//   {
//     title: 'Sides',
//     data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
//   },
//   {
//     title: 'Drinks',
//     data: ['Water', 'Coke', 'Beer'],
//   },
//   {
//     title: 'Desserts',
//     data: ['Cheese Cake', 'Ice Cream'],
//   },
// ];

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <SectionList
//         sections={DATA}
//         keyExtractor={(item, index) => item + index}
//         renderItem={({item}) => (
//           <View style={styles.item}>
//             <Text style={styles.title}>{item}</Text>
//           </View>
//         )}
//         renderSectionHeader={({section: {title}}) => (
//           <Text style={styles.header}>{title}</Text>
//         )}
//       />
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: StatusBar.currentHeight,
//     marginHorizontal: 16,
//   },
//   item: {
//     backgroundColor: '#f9c2ff',
//     padding: 20,
//     marginVertical: 8,
//   },
//   header: {
//     fontSize: 32,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 24,
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {
//   Button,
//   Platform,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
//   StatusBarStyle,
// } from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const STYLES = ['default', 'dark-content', 'light-content'];
// const TRANSITIONS = ['fade', 'slide', 'none'];


// const App = () => {
//   const [hidden, setHidden] = useState(false);
//   const [statusBarStyle, setStatusBarStyle] = useState(STYLES[0]);
//   const [statusBarTransition, setStatusBarTransition] = useState(TRANSITIONS[0]);

//   const changeStatusBarVisibility = () => setHidden(!hidden);

//   const changeStatusBarStyle = () => {
//     const styleId = STYLES.indexOf(statusBarStyle) + 1;
//     if (styleId === STYLES.length) {
//       setStatusBarStyle(STYLES[0]);
//     } else {
//       setStatusBarStyle(STYLES[styleId]);
//     }
//   };

//   const changeStatusBarTransition = () => {
//     const transition = TRANSITIONS.indexOf(statusBarTransition) + 1;
//     if (transition === TRANSITIONS.length) {
//       setStatusBarTransition(TRANSITIONS[0]);
//     } else {
//       setStatusBarTransition(TRANSITIONS[transition]);
//     }
//   };

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <StatusBar
//           animated={true}
//           backgroundColor="#61dafb"
//           barStyle={statusBarStyle}
//           showHideTransition={statusBarTransition}
//           hidden={hidden}
//         />
//         <Text style={styles.textStyle}>
//           StatusBar Visibility:{'\n'}
//           {hidden ? 'Hidden' : 'Visible'}
//         </Text>
//         <Text style={styles.textStyle}>
//           StatusBar Style:{'\n'}
//           {statusBarStyle}
//         </Text>
//         {Platform.OS === 'ios' ? (
//           <Text style={styles.textStyle}>
//             StatusBar Transition:{'\n'}
//             {statusBarTransition}
//           </Text>
//         ) : null}
//         <View style={styles.buttonsContainer}>
//           <Button
//             title="Toggle StatusBar"
//             onPress={changeStatusBarVisibility}
//           />
//           <Button
//             title="Change StatusBar Style"
//             onPress={changeStatusBarStyle}
//           />
//           {Platform.OS === 'ios' ? (
//             <Button
//               title="Change StatusBar Transition"
//               onPress={changeStatusBarTransition}
//             />
//           ) : null}
//         </View>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     backgroundColor: '#ECF0F1',
//   },
//   buttonsContainer: {
//     padding: 10,
//   },
//   textStyle: {
//     textAlign: 'center',
//     marginBottom: 8,
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------------
// import React, {useState} from 'react';
// import {Switch, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [isEnabled, setIsEnabled] = useState(false);
//   const toggleSwitch = () => setIsEnabled(previousState => !previousState);

//   return (
//     <SafeAreaProvider>
//     <SafeAreaView style={styles.container}>
//      <Switch
//      trackColor={{false: '#767577', true: '#a4a4a4ff'}}
//      thumbColor={isEnabled ? '#000000ff' : '#f4f3f4'}
//      ios_backgroundColor="#3e3e3e"
//      onValueChange={toggleSwitch}
//      value={isEnabled}
//     />
//   </SafeAreaView>
//   </SafeAreaProvider>
// );
// };

// const styles = StyleSheet.create({
//  container: {
//  flex: 1,
//  alignItems: 'center',
//  justifyContent: 'center',
// },
// });

// export default App;


// -----------------------------------------------------------------------------------------------------
// import React, {useState} from 'react';
// import {Text, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TextInANest = () => {
// const [titleText, setTitleText] = useState("Rajson Gaba");
// const bodyText = 'Hello all!';

//  const onPressTitle = () => {
//  setTitleText("Bird's Nest [pressed]");
//   };

//   return (
//   <SafeAreaProvider>
//  <SafeAreaView style={styles.container}>
//  <Text style={styles.baseText}>
//  <Text style={styles.titleText} onPress={onPressTitle}>
//  {titleText}
//   {'\n'}
//   {'\n'}
//   </Text>
//   <Text numberOfLines={5}>{bodyText}</Text>
//   </Text>
//   </SafeAreaView>
//   </SafeAreaProvider>
// );
// };

// const styles = StyleSheet.create({
//   container: {
//   flex: 1,
//   },
//   baseText: {
//   fontFamily: 'Cochin',
//   },
//titleText: {
// fontSize: 20,
// fontWeight: 'bold',
// },
// });

// export default TextInANest;


// -----------------------------------------------------------------------------------------------------
// import React from 'react';
// import {StyleSheet, TextInput} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TextInputExample = () => {
// const [text, onChangeText] = React.useState('Name:');
// const [number, onChangeNumber] = React.useState('');

//   return (
//     <SafeAreaProvider>
//    <SafeAreaView>
//    <TextInput
//    style={styles.input}
//    onChangeText={onChangeText}
//    value={text}
//     />
//    <TextInput
//    style={styles.input}
//    onChangeText={onChangeNumber}
//    value={number}
//    placeholder="Message:"
//    keyboardType="numeric"
//    />
//   </SafeAreaView>
//   </SafeAreaProvider>
//  );
// };

// const styles = StyleSheet.create({
//  input: {
//  height: 40,
//  margin: 12,
//  borderWidth: 1,
//  padding: 10,
// },
// });

// export default TextInputExample;
// -----------------------------------------------------------------------------------------------------
// import React, {useState} from 'react';
// import {StyleSheet, Text, TouchableHighlight, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TouchableHighlightExample = () => {
// const [count, setCount] = useState(0);
// const onPress = () => setCount(count + 1);

//   return (
//  <SafeAreaProvider>
//  <SafeAreaView style={styles.container}>
//  <TouchableHighlight onPress={onPress}>
//  <View style={styles.button}>
//  <Text>Tap Tap Tap</Text>
//  </View>
//  </TouchableHighlight>
//  <View style={styles.countContainer}>
//  <Text style={styles.countText}>{count || null}</Text>
//  </View>
//  </SafeAreaView>
//  </SafeAreaProvider>
//  );
// };

// const styles = StyleSheet.create({
//   container: {
//   flex: 1,
//   justifyContent: 'center',
//   paddingHorizontal: 10,
//   },
//   button: {
//   alignItems: 'center',
//   backgroundColor: '#9f9f9fff',
//   padding: 10,
//   },
//   countContainer: {
//   alignItems: 'center',
//   padding: 10,
//   },
//   countText: {
//   color: '#000000ff',
// },
// });

// export default TouchableHighlightExample;


// -----------------------------------------------------------------------------------------------------
// import React, {useState} from 'react';
// import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
// const [count, setCount] = useState(0);
// const onPress = () => setCount(prevCount => prevCount + 1);

//   return (
//   <SafeAreaProvider>
//   <SafeAreaView style={styles.container}>
//   <View style={styles.countContainer}>
//   <Text>Count: {count}</Text>
//   </View>
//   <TouchableOpacity style={styles.button} onPress={onPress}>
//   <Text>Tap Tap Tap</Text>
//  </TouchableOpacity>
// </SafeAreaView>
// </SafeAreaProvider>
// );
// };

// const styles = StyleSheet.create({
// container: {
// flex: 1,
// justifyContent: 'center',
// paddingHorizontal: 10,
// },
// button: {
// alignItems: 'center',
// backgroundColor: '#acacacff',
// padding: 10,
// },
// countContainer: {
// alignItems: 'center',
// padding: 10,
// },
// });

// export default App;


// -----------------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {StyleSheet, TouchableWithoutFeedback, Text, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TouchableWithoutFeedbackExample = () => {
// const [count, setCount] = useState(0);

//   const onPress = () => {
//   setCount(count + 1);
//   };

//   return (
//   <SafeAreaProvider>
//   <SafeAreaView style={styles.container}>
//   <View style={styles.countContainer}>
//   <Text style={styles.countText}>Count: {count}</Text>
//   </View>
//   <TouchableWithoutFeedback onPress={onPress}>
//   <View style={styles.button}>
//   <Text>Tap Tap Tap</Text>
//   </View>
//   </TouchableWithoutFeedback>
//   </SafeAreaView>
//   </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//   flex: 1,
//   justifyContent: 'center',
//   paddingHorizontal: 10,
//   },
//   button: {
//   alignItems: 'center',
//   backgroundColor: '#DDDDDD',
//   padding: 10,
//   },
//   countContainer: {
//   alignItems: 'center',
//   padding: 10,
//   },
//   countText: {
//   color: '#000000ff',
//   },
// });

// export default TouchableWithoutFeedbackExample;

// -----------------------------------------------------------------------------------------------------

// import React from 'react';
// import {View, Text} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const ViewBoxesWithColorAndText = () => {
//   return (
//    <SafeAreaProvider>
//    <SafeAreaView style={{flexDirection: 'row'}}>
//    <View style={{height: 100, backgroundColor: 'black', flex: 0.2}} />
//    <View style={{height: 100, backgroundColor: 'yellow', flex: 0.4}} />
//    <Text>Black and Yellow</Text>
//    </SafeAreaView>
//    </SafeAreaProvider>
//   );
// };

// export default ViewBoxesWithColorAndText;

// -----------------------------------------------------------------------------------------------------
// import React from 'react';
// import {View, VirtualizedList, StyleSheet, Text, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// type ItemData = {
// id: string;
// title: string;
// };

// const getItem = (_data: unknown, index: number): ItemData => ({
// id: Math.random().toString(12).substring(0),
// title: `Item ${index + 1}`,
// });

// const getItemCount = (_data: unknown) => 50;

// type ItemProps = {
// title: string;
// };

// const Item = ({title}: ItemProps) => (
//   <View style={styles.item}>
//   <Text style={styles.title}>{title}</Text>
//   </View>
// );

// const App = () => (
//   <SafeAreaProvider>
//   <SafeAreaView style={styles.container} edges={['top']}>
//   <VirtualizedList
//   initialNumToRender={4}
//   renderItem={({item}) => <Item title={item.title} />}
//   keyExtractor={item => item.id}
//   getItemCount={getItemCount}
//   getItem={getItem}
//   />
//  </SafeAreaView>
//  </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//   flex: 1,
//   marginTop: StatusBar.currentHeight,
//   },
//   item: {
//   backgroundColor: '#8b8b8bff',
//   height: 150,
//   justifyContent: 'center',
//   marginVertical: 8,
//   marginHorizontal: 16,
//   padding: 20,
//   },
//   title: {
//   fontSize: 32,
//   },
// });

// export default App;