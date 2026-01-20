// Import React library
import React from 'react';

// Define the type for the component's props
// This ensures 'name' must be a string
interface GreetingProps {
  name: string;
}

/**
 * Greeting Component
 * A functional component that displays a greeting message.
 * @param {GreetingProps} props - The props object containing the name
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <div>
      {/* Display a greeting message using the 'name' prop */}
      Hello, {name}!
    </div>
  );
};

// Export the component so it can be imported and used in other files
export default Greeting;
