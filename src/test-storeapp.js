// Test script for storeapp method
import { storeapp } from './api/authApi';

// Test with valid credentials
const testValidCredentials = async () => {
  try {
    const credentials = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    console.log('Testing with valid credentials:', credentials);
    const response = await storeapp(credentials);
    console.log('Success! Token received:', response);
    return true;
  } catch (error) {
    console.error('Error with valid credentials:', error.message);
    return false;
  }
};

// Test with invalid email
const testInvalidEmail = async () => {
  try {
    const credentials = {
      email: 'invalid-email',
      password: 'password123'
    };
    
    console.log('Testing with invalid email:', credentials);
    await storeapp(credentials);
    console.error('Error: Should have rejected invalid email');
    return false;
  } catch (error) {
    console.log('Success! Invalid email rejected:', error.message);
    return true;
  }
};

// Test with short password
const testShortPassword = async () => {
  try {
    const credentials = {
      email: 'test@example.com',
      password: 'short'
    };
    
    console.log('Testing with short password:', credentials);
    await storeapp(credentials);
    console.error('Error: Should have rejected short password');
    return false;
  } catch (error) {
    console.log('Success! Short password rejected:', error.message);
    return true;
  }
};

// Run tests
const runTests = async () => {
  console.log('=== TESTING STOREAPP METHOD ===');
  
  const validTest = await testValidCredentials();
  const emailTest = await testInvalidEmail();
  const passwordTest = await testShortPassword();
  
  console.log('=== TEST RESULTS ===');
  console.log('Valid credentials test:', validTest ? 'PASSED' : 'FAILED');
  console.log('Invalid email test:', emailTest ? 'PASSED' : 'FAILED');
  console.log('Short password test:', passwordTest ? 'PASSED' : 'FAILED');
};

runTests();