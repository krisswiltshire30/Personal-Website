import React from "react"
import Seo from "../../components/seo"
import FeederPage, {
  Callout,
  ContactLink,
  H2,
  InternalLink,
  OL,
  P,
  Section,
  UL,
} from "../../components/feeder/feederPage"
import { spotterLinks } from "../../components/spotter/spotterNav"

export const Head = () => (
  <Seo
    title="Delete your Spotter account"
    description="How to delete your Spotter account and data, what is removed, and how to ask for deletion if you cannot sign in."
  />
)

const DeleteAccount = () => (
  <FeederPage
    brand="Spotter"
    title="Delete your account"
    lastUpdated="2 December 2026"
    links={spotterLinks}
    navLabel="Spotter pages"
  >
    <Callout>
      <P>
        This page explains how to delete your Spotter account and its data.
        Spotter is built and run by Kriss Wiltshire, an individual developer.
      </P>
    </Callout>

    <Section>
      <H2>How to delete</H2>
      <P>In Spotter:</P>
      <OL>
        <li>Open Settings.</li>
        <li>Choose Account, then Your data.</li>
        <li>Choose "Delete my account".</li>
      </OL>
      <P>
        You will need your password, and a two-factor code if you use one.
      </P>
    </Section>

    <Section>
      <H2>What is removed</H2>
      <UL>
        <li>Your Spotter templates and workouts.</li>
        <li>Your account details.</li>
        <li>Signed-in sessions.</li>
        <li>Fingerprint and face sign-in tokens for your phones.</li>
      </UL>
      <P>
        The account is closed at once and removed for good after 30 days. A
        backup copy may remain for up to 14 days after that.
      </P>
    </Section>

    <Section>
      <H2>Same login as Feeder</H2>
      <P>
        Spotter and{" "}
        <InternalLink to="/feeder/delete-account">Feeder</InternalLink> share
        one account. Deleting the account removes it for both apps. Download
        your data from each app first if you want a copy.
      </P>
    </Section>

    <Section>
      <H2>Contact</H2>
      <P>
        If you cannot sign in to delete the account, write to <ContactLink />.
      </P>
    </Section>
  </FeederPage>
)

export default DeleteAccount
