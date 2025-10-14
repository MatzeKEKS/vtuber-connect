<template>
    <div class="socialmedia">

        <div class="social-link">
            <img src="/socialmedia/youtube-icon.svg" alt="Logo">
            <h1> YouTube </h1>
        </div>

        <div class="social-link">
            <img src="/socialmedia/twitch-icon.svg" alt="Logo">
            <h1> Twitch </h1>
        </div>

        <div class="social-link">
            <img src="/socialmedia/discord-icon.svg" alt="Logo">
            <h1> Discord </h1>
        </div>

    </div>
</template>

<script>
export default {
    name: 'SocialMedia',
    props: {

    }
}
</script>

<style scoped>
.socialmedia{
    max-width: 1400px;
    margin: 0 auto;

    display: grid;
    gap: 40px;

    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.social-link{
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 5px 16px;
    background: rgba(0, 0, 0, 0.315);
    box-shadow: 0 18px 25px rgba(0,0,0,.6);
    border: solid 2px white;
    border-radius: 18px;
}

.social-link h1 {
    margin: 0;
}
</style>
