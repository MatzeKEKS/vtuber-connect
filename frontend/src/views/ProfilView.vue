<template>
    <section v-if="state==='ready' && vtuber" class="container">
        <div class="profil">

            <div>
                <Profil :img="vtuber.img" :name="vtuber.name" :description="vtuber.description"/>
            </div>

            <div>
                <SocialMedia/>
            </div>

            <div>
                <!-- Aufruf auf einen Streamplan per png -->
            </div>

        </div>
    </section>
</template>

<!-- ------------------------------------------------------------------------------------------------ -->

<script>
import Profil from '@/components/Profil.vue';
import SocialMedia from '@/components/SocialMedia.vue';

export default{
    name: 'ProfilView',

    // wegen props:true im Router bekommt man den URL-Param als Prop
    props: { name: String },

    components: {
        Profil,
        SocialMedia
    },

    data() {
        return{
            user: null,
            state: 'loading'   // 'loading' | 'ready' | 'error'
        }
    },

    methods: {
        slugify (s) {
            return s.toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        },

        async load () {
            try {
                this.state = 'loading'
                const res = await fetch('/data/vtubers.json')   // später: /api/users?slug=...
                const list = await res.json()

                // Falls dein JSON schon ein Feld "slug" hätte, nimm v.slug === this.name
                this.vtuber = list.find(v => this.slugify(v.name) === this.name) || null
                this.state = 'ready'
            }
            catch (e) {
                console.error(e)
                this.vtuber = null
                this.state = 'error'
            }
        }
    },

    mounted () { this.load() },

    // Falls man von /user/matze → /user/foxii navigiert, ohne die Seite zu verlassen
    watch: { name () { this.load() } }
}
</script>

<!-- ------------------------------------------------------------------------------------------------ -->

<style scoped>

.profil {
    display: flex;
    flex-direction: column;
    height: 100vh;

    /* background: linear-gradient(#000000, #180041) fixed no-repeat; */
    background: linear-gradient(rgba(0, 0, 0, 1), rgba(0, 0, 0, 0)) fixed no-repeat;

    padding-inline: clamp(16px, 4vw, 48px);
}

</style>