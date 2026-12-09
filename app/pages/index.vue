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
        <a class="btn ghost" :href="p.linkedin" target="_blank" rel="me noopener">LinkedIn</a>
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
      <div class="sec-head">
        <h2>Projects</h2>
        <NuxtLink class="more" to="/works">Case studies &rarr;</NuxtLink>
      </div>
      <div class="grid">
        <article v-for="pr in p.projects" :key="pr.name" class="proj">
          <h3>{{ pr.name }}</h3>
          <code>{{ pr.tag }}</code>
          <p>{{ pr.text }}</p>
          <p v-if="pr.demo || pr.repo" class="proj-links">
            <a v-if="pr.demo" :href="pr.demo" target="_blank" rel="noopener">Live demo</a>
            <a v-if="pr.repo" :href="pr.repo" target="_blank" rel="noopener">Code</a>
          </p>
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

<style scoped>
/* keep the hairline grid, but let empty trailing cells blend into the page instead of showing a solid block */
.grid{background:var(--bg)}
.proj{box-shadow:1px 1px 0 0 var(--line)}
.proj-links{display:flex;gap:1.1rem;margin:.9rem 0 0;font-size:.9rem;font-weight:500}
.proj-links a{text-decoration:none;border-bottom:1px solid var(--line);padding-bottom:1px}
.proj-links a:hover{border-bottom-color:currentColor}
.sec-head{display:flex;align-items:baseline;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:1.25rem}
.sec-head h2{margin-bottom:0}
.more{font-size:.95rem;font-weight:500;text-decoration:none;border-bottom:1px solid var(--line);padding-bottom:1px;white-space:nowrap}
.more:hover{border-bottom-color:currentColor}
</style>
