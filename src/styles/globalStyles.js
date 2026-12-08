import { createGlobalStyle } from 'styled-components';

const globalStyles = createGlobalStyle`
    html {
        overflow-y: visible;
        overflow-x: hidden;
    }

    body {
        min-height: 100vh;
        overflow-x: hidden;
        overflow-y: auto;
    }

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Poppins", sans-serif;
        font-weight: 400;
    }

    button {
        cursor: pointer;
    }
`;

export default globalStyles;
