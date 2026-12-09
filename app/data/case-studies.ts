type Section = { label: string; paragraphs?: string[]; bullets?: string[] }

export type CaseStudy = {
  slug: string
  name: string
  tag: string
  summary: string
  sections: Section[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'cxlink',
    name: 'CXLink',
    tag: 'Vue 2/3 · Vue Flow · Pinia',
    summary: 'A banking web platform, and the scenario builder that had no template to copy.',
    sections: [
      {
        label: 'Problem',
        paragraphs: [
          `CXLink is a web platform for a bank's daily work: accounts, transfers, cards, the screens people work in all day. It ran to more than 10 screens. One of them was a scenario builder, where someone lays out a flow step by step on a canvas of connected nodes. The builder was the piece with no template to copy, and the hardest part of the project.`
        ]
      },
      {
        label: 'Constraints',
        bullets: [
          `Pages shipped daily: a build and a deploy went out every day, so work had to land in small pieces.`,
          `The canvas came from Vue Flow. It draws nodes and edges, but everything inside a node, the rules for what can connect to what, and saving and reopening a flow were mine to build.`,
          `A saved flow had to go through the platform's own REST API in its own format, so the canvas and the API had to agree on the same data.`
        ]
      },
      {
        label: 'What I built',
        paragraphs: [
          `The builder end to end: the canvas screen, the custom node components, the state that holds the flow, and the mapping between what the canvas works with and what the API stores. Around it: the list of saved scenarios, opening one, editing it and saving it back.`
        ]
      },
      {
        label: 'How it works',
        paragraphs: [
          `Vue Flow owns the canvas, but the flow itself lives in a Pinia store as plain nodes and edges, so the rest of the app can read it without going through the library. Each step type is its own Vue component, so a node renders as the platform's own form fields instead of a generic box. Saving runs the store through a mapper that produces the API's scenario shape; loading runs it the other way. The canvas never talks to the API directly.`
        ]
      },
      {
        label: `What I'd do differently`,
        paragraphs: [
          `Write the mapper first. Building the canvas and the stored format in parallel means every change lands in two places, so I'd settle the format before drawing anything. I'd also type each node's data per step type from the start instead of one loose object across all of them, and keep the builder on its own branch behind a flag, so a half-finished canvas could never hold up that evening's deploy.`
        ]
      }
    ]
  },
  {
    slug: 'trusted-pay',
    name: 'Trusted Pay',
    tag: 'Nuxt 4 · REST · KNET',
    summary: 'A payment gateway that banks put inside their own apps, built around the KNET network.',
    sections: [
      {
        label: 'Problem',
        paragraphs: [
          `Trusted Pay is a payment gateway that banks put inside their own apps, so a customer can pay without leaving it. The app side had to carry a payment from the order screen to a result the customer understands. The hard part was KNET, the payment network behind it. KNET's API is not a general REST endpoint: it has a fixed request format, fields it will refuse, and its own set of result codes, and none of that looks like the rest of a banking app.`
        ]
      },
      {
        label: 'Constraints',
        bullets: [
          `KNET's contract was fixed. The request had a shape we could not negotiate, and the result codes were KNET's, not ours, so each one had to become something a customer can understand and act on.`,
          `A payment steps out of the app and comes back. In between, the customer can refresh, hit back or close the tab, so the app has to know which payment is pending before it leaves and what happened when it returns.`,
          `More than 10 screens, and pages went out with a build and a deploy every day.`
        ]
      },
      {
        label: 'What I built',
        paragraphs: [
          `The app side of the payment flow: the payment screens, the request the app assembles, the handling of what KNET returns, and the result screens for paid, declined and cancelled. Behind them, the mapping from KNET's result codes to the messages the app shows.`
        ]
      },
      {
        label: 'How it works',
        paragraphs: [
          `Every result code goes through one lookup that turns it into an app state and a message; no screen decides for itself what a code means. The pending payment is recorded before the customer is sent to pay, so a return, a refresh or a back button lands on the right outcome instead of an empty screen. The result screens read that state.`
        ]
      },
      {
        label: `What I'd do differently`,
        paragraphs: [
          `Get KNET's full list of result codes on day one and map all of them before building a single screen. The success path is the easy half and the half you can demo; declined, cancelled and timed-out are where the app gets judged. I'd also write the payment state as one small state machine from the start rather than adding states as they turned up.`
        ]
      }
    ]
  }
]
