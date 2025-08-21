import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Register from './components/Register';
import Login from './components/login';
import Dashboard from './components/Dashboard';
import ProfileScreen from './screens/ProfileScreen';

const stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <stack.Navigator>
        <stack.Screen name="Signup" component={Register} />
        <stack.Screen name="Login"  component={Login}/>
        {/* <stack.Screen name="Dashboard" component={Dashboard}/> */}
        <stack.Screen name="Profile" component={ProfileScreen}/>
      </stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
