import React from "react"
import Seo from "../../components/seo"
import FeederPage, {
  A,
  Callout,
  ContactLink,
  H2,
  H3,
  InternalLink,
  P,
  Section,
  UL,
} from "../../components/feeder/feederPage"
import { spotterLinks } from "../../components/spotter/spotterNav"

export const Head = () => (
  <Seo
    title="Spotter privacy notice"
    description="Privacy notice for Spotter: what account and workout data is kept, who receives it, how long it is kept, and how to ask for a copy or deletion."
  />
)

const Privacy = () => (
  <FeederPage
    brand="Spotter"
    title="Privacy notice"
    lastUpdated="2 December 2026"
    links={spotterLinks}
    navLabel="Spotter pages"
  >
    <Callout>
      <P>
        Spotter shares the same account as{" "}
        <InternalLink to="/feeder/privacy">Feeder</InternalLink>. Agreeing in
        either app currently uses one consent version.
      </P>
    </Callout>

    <Section>
      <H2>Who we are</H2>
      <P>
        Spotter is run by Kriss Wiltshire, a sole developer in the UK, who is
        the controller of your personal data. Contact: <ContactLink />. You can
        complain to the Information Commissioner's Office at{" "}
        <A href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </A>
        .
      </P>
    </Section>

    <Section>
      <H2>What we keep, and why</H2>
      <UL>
        <li>
          <strong>Your account:</strong> your email, name and a hashed password
          (never the password itself), so you can sign in. If you turn on
          two-factor sign-in, an encrypted secret and recovery codes. If you
          turn on fingerprint or face sign-in, a token for that phone.
        </li>
        <li>
          <strong>Your workouts and templates:</strong> names, dates, exercises,
          sets, notes and related progress figures you log in Spotter.
        </li>
        <li>
          <strong>Sign-in and security log:</strong> the kind of event, the time
          and the network address, for a year, to protect your account.
        </li>
        <li>
          <strong>Device settings on the phone:</strong> theme, rest-timer
          choices, bars and plates, and similar, kept only on that device.
        </li>
      </UL>
      <P>
        We do not sell your data, use it for advertising, or build profiles to
        sell.
      </P>
    </Section>

    <Section>
      <H2>Who else receives it</H2>
      <P>Only what a feature needs.</P>

      <H3>Email</H3>
      <P>
        An email service sends sign-up and password-reset messages. It receives
        the address those messages go to, and the content of the message.
      </P>

      <H3>Password check</H3>
      <P>
        When a new password is set, a hashed prefix of it is checked against{" "}
        <A
          href="https://haveibeenpwned.com/Privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pwned Passwords (Have I Been Pwned)
        </A>
        . The password itself is not sent.
      </P>

      <H3>Private network</H3>
      <P>
        Spotter is reached over a private network provided by{" "}
        <A
          href="https://tailscale.com/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tailscale
        </A>
        .
      </P>

      <P>
        Spotter does not send workouts to an AI provider. Feeder, if you use it
        with the same account, has its own processors listed in{" "}
        <InternalLink to="/feeder/privacy">Feeder's privacy policy</InternalLink>
        .
      </P>
    </Section>

    <Section>
      <H2>How long we keep it</H2>
      <P>
        While your account exists. When you delete your account it is closed at
        once and removed for good after 30 days. Backups may keep a copy for up
        to 14 days after that. The sign-in and security log is removed after
        one year. See{" "}
        <InternalLink to="/spotter/delete-account">
          how to delete your account
        </InternalLink>
        .
      </P>
    </Section>

    <Section>
      <H2>Your rights</H2>
      <P>
        You can ask to see, correct, download or delete your data. In the app,
        Settings, Account, Your data has "Download my data" and "Delete my
        account". For anything else, write to <ContactLink />. We answer within
        one month.
      </P>
    </Section>

    <Section>
      <H2>How we protect it</H2>
      <P>
        Passwords are hashed, sign-in attempts are limited, and each person's
        Spotter rows are separated by the database. We cannot promise nothing
        will ever go wrong. If it does and your information is at risk, we will
        tell you and the ICO as the law requires.
      </P>
    </Section>

    <Section>
      <H2>Changes</H2>
      <P>
        We will tell you in the app if this changes in a way that matters.
        Version 2026-12-02.
      </P>
    </Section>
  </FeederPage>
)

export default Privacy
