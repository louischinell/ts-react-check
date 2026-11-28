//removing the import 'import React from 'react';' as we're using another way of declaring the prop typing

//added an interface for the greeting prompt with name set as string
interface GreetingPrompt {
    name: string;
} 

//added prop type checking in function
const Greeting= ({ name }:GreetingPrompt) => { 
return <div>Hello, {name}!</div>;
 };
 export default Greeting;