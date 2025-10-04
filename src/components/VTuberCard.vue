<template>

    <div class="vtuber-cards">

        <!-- Beispielhafte VTuber-Karten -->
        <img class="vtuber-img" :src="img">
        <h1 :style="{ color }" style="margin: 0;">{{ name }}</h1>

    </div>

</template>



<script>

export default {
    name: "VTuberCard",
    props: {
        // Du kannst hier Props definieren, wenn du Daten von der Elternkomponente erhalten möchtest
        img: String,
        name: String,
        color: { type: String, default: '#fff' }
    },

};

</script>


<style scoped>
.vtuber-cards {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    padding: 5px;
    margin: 10px;
    gap: 10px;
    width: fit-content;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(110, 110, 110, 0.6);
    border-radius: 25px;
    box-shadow: 0 12px 15px rgba(0, 0, 0, 0.6);
    transition: transform 0.2s;
}

.vtuber-cards:hover {
    transform: scale(1.05);
}

.vtuber-img {
    width: 250px;
    height: 250px;
    border-radius: 25%;
    display: block;
}

</style>