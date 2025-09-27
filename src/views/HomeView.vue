<template>
    <div class="home">

        <h1 class="headline-pacifico">VTuber Connect </h1>

        <p class="info-text">
            Verbinde dich mit anderen VTubern
        </p>


        <Carousel v-bind="carouselSettings">
            <Slide v-for="vtuber in vtuberList" :key="vtuber.id">
                <VTuberCard
                    :image="vtuber.image"
                    :name="vtuber.name" />
            </Slide>
        </Carousel>

    </div>
</template>

<script>
import 'vue3-carousel/dist/carousel.css';
import VTuberCard from '@/components/VTuberCard.vue';
import { Carousel, Slide } from 'vue3-carousel';

export default {
    name: 'HomeView',
    components: {
        VTuberCard,
        Carousel,
        Slide
    },

    data() {
        return {
            vtuberList: [],
            carouselSettings: {
                wrapAround: true,
                pauseAutoplayOnHover: true,
                autoplay: 2000,
                breakpoints: {          // responsive wie bei Bootstrap-Beispielen
                    0:   { itemsToShow: 1},
                    720: { itemsToShow: 2},
                    1000: { itemsToShow: 3},
                    1245: { itemsToShow: 4},
                    1600: { itemsToShow: 5},
                    1920: { itemsToShow: 6},
                    2200: { itemsToShow: 7},
                    2500: { itemsToShow: 8}
                }
            }
        }
    },

    async mounted () {
        const res = await fetch('/data/vtubers.json')
        this.vtuberList = await res.json()
    }

}



</script>

<style scoped>

.home {
    display: flex;
    flex-direction: column;
    height: 100vh; /* Volle Höhe des Viewports */
    text-align: center;
    box-sizing: border-box; /* Padding in die Gesamtgröße einbeziehen */
    background: radial-gradient(circle, rgba(255, 255, 255, 0), rgba(0, 0, 0, 0.8)) fixed no-repeat;
}

.headline-pacifico {
    font-family: "Pacifico", cursive;
    color: white;
    font-size: 6em;
    text-shadow: 20px 20px 15px rgba(0, 0, 0, 0.6); /* Leichter Schatten für Tiefe */
    text-align: center;
    margin: 0;
}

.info-text{
    font-size: 2.5em;
    margin: 0;
    color: white;
    text-align: center;
}

:deep(.vtuber-cards) { margin: 50px 0px 50px 0px; }

</style>