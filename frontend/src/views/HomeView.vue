<template>
    <section class="home">

        <div class="headline">
            <h1 class="headline-pacifico">VTuber Connect </h1>
        </div>

        <div class="creator-carousel">
            <Carousel v-bind="carouselSettings">
                <Slide v-for="vtuber in vtuberList" :key="vtuber.id">
                    <router-link
                        class="slide-link"
                        :to="{ name: 'profil', params: {name: slugify(vtuber.name)} }"
                        :aria-label="` Profil von ${vtuber.name}`">
                            <VTuberCard
                                :img="vtuber.img"
                                :name="vtuber.name"
                                :color="vtuber.color"
                            />
                    </router-link>
                </Slide>
            </Carousel>
        </div>

    </section>
</template>

<!-- ------------------------------------------------------------------------------------------------ -->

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
                    580: { itemsToShow: 2},
                    820: { itemsToShow: 3},
                    1100: { itemsToShow: 4},
                    1400: { itemsToShow: 5},
                    1720: { itemsToShow: 6},
                    2000: { itemsToShow: 7},
                    2250: { itemsToShow: 8}
                }
            }
        }
    },

    methods:{
        slugify (search) {
            return search.toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        }
    },

    async mounted () {
        const res = await fetch('/data/vtubers.json')
        this.vtuberList = await res.json()
    }

}
</script>

<!-- ------------------------------------------------------------------------------------------------ -->

<style scoped>
.home {
    display: flex;
    flex-direction: column;
    height: 100vh;
    text-align: center;
    background: linear-gradient(rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0)60%) fixed no-repeat;
}

.headline{
    margin-top: 5vh;
}

.headline-pacifico {
    font-family: "Pacifico", cursive;
    color: white;
    font-size: 6em;
    text-shadow: 20px 20px 15px rgba(0, 0, 0, 0.6);
    text-align: center;
    margin: 0;
}

.slide-link{
  display:inline-block;
  text-decoration:none;
  color:inherit;
}

.creator-carousel{
    padding: 2vh 0vh 2vh 0vh;
}

:deep(.vtuber-cards) { margin: 50px 0px 50px 0px; }

:deep(.carousel__slide) {
    display:flex;
    justify-content:center;
}

</style>