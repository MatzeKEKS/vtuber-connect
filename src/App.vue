<template>
    <Header></Header>
    <router-view/>
</template>

<script>
import Header from './components/Header.vue';

export default {
    components: {
        Header
    }
}
</script>

<style>

body {
    min-height: 100%;
    margin: 0;
    background: linear-gradient(#10002B, #9D4EDD) fixed no-repeat;
    color: white;
}

/* ------------------ Font Styles ------------------ */

/* normal */
@font-face {
    font-family: "Open Sans";
    src: url("../public/fonts/open-sans/OpenSans-VariableFont_wdth,wght.woff2") format("woff2");
    font-weight: 100 900;      /* komplette Spanne */
    font-stretch: 75% 125%;    /* wdth-Achse (falls du Condensed/Expanded nutzt) */
    font-style: normal;
    font-display: swap;
}

/* italic */
@font-face {
    font-family: "Open Sans";
    src: url("../public/fonts/open-sans/OpenSans-Italic-VariableFont_wdth,wght.woff2") format("woff2");
    font-weight: 100 900;
    font-stretch: 75% 125%;
    font-style: italic;
    font-display: swap;
}

html {
    font-family: "Open Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
}

/* Pacifico */
@font-face {
    font-family: "Pacifico";
    src: url("../public/fonts/pacifico/Pacifico-Regular.woff2") format("woff2");
}

/* Press Start 2P */
@font-face {
    font-family: "Press Start 2P";
    src: url("../public/fonts/press-start/PressStart2P-Regular.woff2") format("woff2");
}
</style>
