<template>
    <div class="about">

        <div id="Profilbild">
            <img class="profil-img" :src="img" :alt="`${name} Profilbild`" />
        </div>

        <div id="about-info">
            <div class="username">
                <p style="margin: 0">{{ name }}</p>
            </div>

            <div class="description">
                <p v-if="description" style="margin: 0">{{ description }}</p>
            </div>
        </div>

    </div>
</template>

<!-- ------------------------------------------------------------------------------------------------ -->

<script>
export default {
    name: 'Profil',
    props: {
        img: String,
        name: String,
        description: String
    }
}
</script>

<!-- ------------------------------------------------------------------------------------------------ -->

<style scoped>
.about {
    max-width: 1400px;
    margin: 60px auto;
    padding: 0;

    display: grid;
    gap: 40px;

    grid-template-columns: 1fr;
    text-align: center;
}


@media (min-width: 900px) {
    .about {
        grid-template-columns: 320px 1fr;
        text-align: left;
    }
}

.profil-img {
    width: min(90vw, 320px);
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 24px;
    border: 2px solid #000;
    box-shadow: 0 18px 25px rgba(0,0,0,.6);
    display: block;
    margin-inline: auto;
}

.username {
    font-size: clamp(42px, 10vw, 82px);
    font-weight: 600;
}

.description {
    margin: 20 auto;
    font-size: clamp(24px, 4vw, 40px);
    font-weight: 400;
}

</style>