import { Global, css } from "@emotion/react";
import { colors } from "./colors";

export const GlobalStyles = () => (
  <Global
    styles={css`
      @import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&display=swap");

      :root {
        /* White */
        --color-white: ${colors.white.default};
        --color-white-darker: ${colors.white.darker};
        --color-white-violet: ${colors.white.violet};
        --color-white-pink: ${colors.white.pink};
        --color-white-yellow: ${colors.white.yellow};

        /* Black */
        --color-black: ${colors.black.default};
        --color-black-lighter: ${colors.black.lighter};

        /* Violet */
        --color-violet: ${colors.violet.default};
        --color-violet-lighter: ${colors.violet.lighter};
        --color-violet-light: ${colors.violet.light};
        --color-violet-darker: ${colors.violet.darker};
        --color-violet-dark: ${colors.violet.dark};

        /* Grey */
        --color-grey: ${colors.grey.default};
        --color-grey-darker: ${colors.grey.darker};
        --color-grey-lighter: ${colors.grey.lighter};
        --color-grey-dark: ${colors.grey.dark};

        /* Yellow */
        --color-yellow: ${colors.yellow.default};
        --color-yellow-lighter: ${colors.yellow.lighter};
        --color-yellow-darker: ${colors.yellow.darker};
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        padding: 0;
        font-family: "Pixelify Sans", monospace;
        background-color: var(--color-white);
        color: var(--color-black);
        user-select: none;
      }
    `}
  />
);
