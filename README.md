# vtuber-connect

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).



### Code hilfe:

slugify (s) {
  return s
    .toLowerCase()                           // Groß->klein
    .normalize('NFD')                        // zerlegt Umlaute (ä -> a + ◌̈)
    .replace(/[\u0300-\u036f]/g, '')         // entfernt die kombinierten Akzente (◌̈)
    .replace(/[^a-z0-9]+/g, '-',)            // alles Nicht-Alphanum. -> '-'
    .replace(/(^-|-$)/g, '')                 // führende/letzte '-' weg
}



:to="{ name: 'profil', params: {name: slugify(vtuber.name)} }"
:aria-label="` Profil von ${vtuber.name}`">

das name: 'profil' -> verweist auf die benannte Route, die im Router definiert wurde:
    { path: '/user/:name([a-z0-9-]+)', name: 'profil', component: ProfilView, props: true }


grid-template-columns: 1fr 1fr;
--> zwei gleich breite Spalten, je 50% des verbleibenden Platzes

grid-template-columns: 2fr 1fr;
--> erste Spalte doppelt so breit wie die zweite (2:1)

grid-template-columns: 320px 1fr;
--> linke Spalte 320px fix, rechte füllt den restlichen Platz

grid-template-columns: minmax(220px, 1fr) 2fr;
--> Spalte 1 mind. 220px, sonst bis zu 1 Anteil; Spalte 2 bekommt doppelt so viel Restplatz

grid-template-columns: repeat(3, 1fr);
--> drei gleich breite Spalten

grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
--> so viele Spalten wie reinpassen, jede min 220px, sonst flexibel

% verteilt inklusive der fixen Spalten (kann zu Überläufen führen).
fr verteilt nur den übrig gebliebenen Platz → oft das, was man „intuitiv“ will.