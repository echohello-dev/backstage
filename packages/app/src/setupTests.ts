import '@testing-library/jest-dom';

// Rendering full pages and driving user events can exceed Jest's default
// timeout on busy machines.
jest.setTimeout(60_000);
