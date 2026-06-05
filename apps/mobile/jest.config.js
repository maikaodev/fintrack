module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['./src/_test_/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleNameMapper: {
    '^@/(.*)\\.css$': '<rootDir>/src/_test_/mocks/styleMock.js',
    '^@/(.*)$': '<rootDir>/src/$1',
    '^.+\\.(css|less|scss|sass)$': '<rootDir>/src/_test_/mocks/styleMock.js',
    '^.+\\.(gif|ttf|eot|svg|png|jpg|jpeg)$':
      '<rootDir>/src/_test_/mocks/fileMock.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?@?react-native|@react-native|react-native|@expo|expo(nent)?|@expo(nent)?/.*|@unimodules/.*|unimodules|sentry-expo|native-base)',
  ],
};
