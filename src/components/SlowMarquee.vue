<!-- components/SlowMarquee.vue -->
<template>
  <div class="marquee" ref="wrap">
    <div class="track" ref="track" :style="{'--duration': duration + 's'}">
      <!-- wir rendern den Inhalt ZWEI Mal für einen nahtlosen Loop -->
      <div class="row">
        <div v-for="(item, i) in items" :key="'a'+i" class="card">
          <img :src="item.img" :alt="item.name || 'image'" />
        </div>
      </div>
      <div class="row">
        <div v-for="(item, i) in items" :key="'b'+i" class="card">
          <img :src="item.img" :alt="item.name || 'image'" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'SlowMarquee',
  props: {
    items: { type: Array, required: true },
    pxPerSec: { type: Number, default: 40 }
  },
  data() {
    return {
      duration: 40,
      _recalc: null,           // <- Referenz für removeEventListener
    }
  },
  mounted() {
    this._recalc = () => {
      const row = this.$refs.track?.querySelector('.row')
      if (!row) return
      const half = row.scrollWidth
      this.duration = Math.max(10, half / this.pxPerSec)
    }

    this._recalc()

    // Nachladen der Bilder berücksichtigen
    this.$el.querySelectorAll('img').forEach(img => {
      if (!img.complete) img.addEventListener('load', this._recalc, { once: true })
    })

    window.addEventListener('resize', this._recalc)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this._recalc)
  }
}

</script>

<style scoped>

.marquee {
    position: relative;
    overflow: hidden;
    padding: 32px 0;
    /* Rand-Fades wie bei dir */
}
.marquee::before,
.marquee::after {
    content: "";
    position: absolute; top: 0; bottom: 0; width: 140px;
    pointer-events: none; z-index: 5;
}
.marquee::before {
    left: 0;
    background: linear-gradient(90deg, rgba(10,10,14,.95), rgba(10,10,14,0));
}
.marquee::after {
    right: 0;
    background: linear-gradient(270deg, rgba(10,10,14,.95), rgba(10,10,14,0));
}

.track {
    display: flex;
    width: max-content;
    /* Der Trick: Zwei identische Reihen -> -50% verschieben ergibt nahtlosen Loop */
    animation: scroll var(--duration, 40s) linear infinite;
}
.marquee:hover .track { animation-play-state: paused; } /* optional Pause bei Hover */

.row { display: flex; gap: 32px; }
.card { width: 360px; flex: 0 0 auto; }
.card img {
    display: block; width: 100%; height: 220px; object-fit: cover;
    border-radius: 18px; box-shadow: 0 12px 36px rgba(0,0,0,.35);
}

/* Endlos-Scrollen */
@keyframes scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
}

/* respect system setting */
@media (prefers-reduced-motion: reduce) {
    .track { animation: none; }
}

</style>
