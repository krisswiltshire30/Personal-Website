import React from "react"
import Seo from "../../components/seo"
import FeederPage, {
  H2,
  InternalLink,
  P,
  Section,
} from "../../components/feeder/feederPage"
import { spotterLinks } from "../../components/spotter/spotterNav"

export const Head = () => (
  <Seo
    title="Spotter terms of service"
    description="Terms of service for Spotter, a personal workout logger. Spotter is not medical or coaching advice."
  />
)

const Terms = () => (
  <FeederPage
    brand="Spotter"
    title="Terms of service"
    lastUpdated="2 December 2026"
    links={spotterLinks}
    navLabel="Spotter pages"
  >
    <Section>
      <H2>The service</H2>
      <P>
        Spotter is a workout logger. It is provided as-is for personal use. It
        is not medical or coaching advice.
      </P>
    </Section>

    <Section>
      <H2>Your account</H2>
      <P>
        You must be an adult to create an account. Keep your password private.
        You are responsible for what is done with your account. The same sign-in
        works for <InternalLink to="/feeder/terms">Feeder</InternalLink> if you
        use that app too.
      </P>
    </Section>

    <Section>
      <H2>Acceptable use</H2>
      <P>
        Do not try to break the service, access other people's data, or use it
        for anything illegal.
      </P>
    </Section>

    <Section>
      <H2>Our responsibility</H2>
      <P>
        We run Spotter carefully but cannot promise it will always be available
        or free of mistakes. We are not liable for lost workouts beyond what the
        law requires for a free personal service.
      </P>
    </Section>

    <Section>
      <H2>Ending the service</H2>
      <P>
        You can{" "}
        <InternalLink to="/spotter/delete-account">
          delete your account
        </InternalLink>{" "}
        at any time (Settings, Account, Your data). We may stop the service or
        close an account that breaks these terms.
      </P>
    </Section>

    <Section>
      <H2>Changes</H2>
      <P>
        We may change these terms. When the change matters, the app will ask you
        to agree again. Version 2026-12-02.
      </P>
    </Section>
  </FeederPage>
)

export default Terms
