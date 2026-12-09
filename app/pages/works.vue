<script setup lang="ts">
import { caseStudies } from '~/data/case-studies'
import { profile as p } from '~/data/profile'

useHead({
  title: 'Case studies — Hossam Mahmoud',
  meta: [
    {
      name: 'description',
      content:
        'Two frontend projects in detail: CXLink, a banking web platform with a scenario builder built on Vue Flow, and Trusted Pay, a payment gateway built around the KNET network.'
    }
  ]
})
</script>

<template>
  <main class="wrap">
    <nav class="top"><NuxtLink to="/">&larr; {{ p.name }}</NuxtLink></nav>

    <header class="head">
      <h1>Case studies</h1>
      <p class="lead">Two projects, written the way I would talk through them: the problem, what made it hard, what I built, and what I would do differently.</p>
    </header>

    <article v-for="cs in caseStudies" :key="cs.slug" class="cs">
      <div class="cs-head">
        <h2>{{ cs.name }}</h2>
        <code>{{ cs.tag }}</code>
        <p class="cs-summary">{{ cs.summary }}</p>
      </div>
      <div class="rows">
        <div v-for="s in cs.sections" :key="s.label" class="row">
          <h3>{{ s.label }}</h3>
          <div class="val">
            <p v-for="t in s.paragraphs" :key="t">{{ t }}</p>
            <ul v-if="s.bullets">
              <li v-for="b in s.bullets" :key="b">{{ b }}</li>
            </ul>
          </div>
        </div>
      </div>
    </article>

    <footer>{{ p.location }} — <a :href="`mailto:${p.email}`">{{ p.email }}</a></footer>
  </main>
</template>

<style scoped>
.top{margin-bottom:3.5rem;font-size:.95rem}
.top a{text-decoration:none;border-bottom:1px solid var(--line);padding-bottom:1px}
.top a:hover{border-bottom-color:currentColor}
.head{max-width:38rem}
.head h1{font-size:clamp(2.25rem,6vw,3.5rem)}
.head .lead{color:var(--muted);margin:1rem 0 0}
.cs{margin-top:4.5rem;padding-top:2rem;border-top:1px solid var(--line)}
.cs-head h2{font-size:clamp(1.6rem,4vw,2.1rem)}
.cs-head code{display:block;margin-top:.6rem;font:400 .8rem 'IBM Plex Mono',monospace;color:var(--green)}
.cs-summary{margin:.85rem 0 0;color:var(--muted);max-width:38rem}
.rows{margin-top:2rem}
.row{display:grid;grid-template-columns:13rem 1fr;gap:1.5rem;padding:1.4rem 0;border-top:1px solid var(--line)}
.row h3{font:400 .78rem/1.7 'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.09em;color:var(--muted);margin:0}
.val{max-width:40rem}
.val p{margin:0 0 .9rem}
.val p:last-child{margin-bottom:0}
.val ul{margin:0;padding-left:1.1rem}
.val li{margin-bottom:.6rem}
.val li:last-child{margin-bottom:0}
@media (max-width:640px){
  .row{grid-template-columns:1fr;gap:.5rem;padding:1.2rem 0}
  .cs{margin-top:3.5rem}
}
</style>
