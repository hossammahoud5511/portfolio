<script setup lang="ts">
import { profile as p } from '~/data/profile'
</script>

<template>
  <main class="wrap">
    <header class="hero">
      <pre class="sfc" aria-hidden="true"><span class="k">&lt;template&gt;</span><span class="l"><span class="t">&lt;Developer</span> stack="vue,nuxt" years="5" <span class="t">/&gt;</span></span><span class="k">&lt;/template&gt;</span></pre>
      <h1>{{ p.name }}</h1>
      <p class="role">{{ p.role }} · Vue & Nuxt</p>
      <p class="lead">{{ p.summary }}</p>
      <div class="actions">
        <a class="btn" :href="`mailto:${p.email}`">Email me</a>
        <a class="btn ghost" :href="`tel:${p.phone.replace(/\s/g, '')}`">{{ p.phone }}</a>
        <a class="btn ghost" :href="p.github" target="_blank" rel="me noopener">GitHub</a>
      </div>
    </header>

    <section>
      <h2>Experience</h2>
      <ul class="exp">
        <li v-for="e in p.experience" :key="e.company">
          <strong>{{ e.company }}</strong><span>{{ e.field }}</span><em>{{ e.years }}</em>
        </li>
      </ul>
    </section>

    <section>
      <h2>Projects</h2>
      <div class="grid">
        <article v-for="pr in p.projects" :key="pr.name" class="proj">
          <h3>{{ pr.name }}</h3>
          <code>{{ pr.tag }}</code>
          <p>{{ pr.text }}</p>
        </article>
      </div>
    </section>

    <section>
      <h2>Stack</h2>
      <p class="stack"><span v-for="s in p.stack" :key="s">{{ s }}</span></p>
    </section>

    <section class="meta">
      <div><h2>Education</h2><p>{{ p.education }}</p></div>
      <div><h2>Languages</h2><p>{{ p.languages.join(', ') }}</p></div>
    </section>

    <footer>{{ p.location }} — <a :href="`mailto:${p.email}`">{{ p.email }}</a></footer>
  </main>
</template>
