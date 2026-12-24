import Blessing from './Blessing';
import Countdown from './Countdown';
import Gallery from './Gallery';
import Scratch from './Scratch';
import { Divider, Line, Script } from './Sheet';

const mapLink = (place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

export default function buildPages({ couple, families, wedding, shlok, events, gallery, art }) {
  const names = (className) => (
    <Script as="h1" className={className}>
      {couple.first} <em>&amp;</em> {couple.second}
    </Script>
  );

  const family = ([grandchild, child], { grandparents, parents, city }) => (
    <Line className="parents">
      <span>
        {grandchild} of {grandparents}
      </span>
      <span>
        {child} of {parents}
      </span>
      <span>{city}</span>
    </Line>
  );

  return [
    {
      id: 'cover',
      title: 'Invitation',
      art: art.cover,
      content: (
        <>
          <Line className="sanskrit">॥ श्री गणेशाय नमः ॥</Line>
          <Line className="kicker tight">{wedding.kicker}</Line>
          {names('names compact')}
          <Divider />
          <Line className="kicker">Wedding Invitation</Line>
        </>
      ),
    },
    {
      id: 'blessings',
      title: 'With the blessings of Lord Ganesha',
      art: art.blessing,
      content: (
        <>
          <Line className="sanskrit shlok">
            {shlok.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </Line>
          <Line className="small">
            With the blessings of Lord Ganesha, we request the honour of your presence at the wedding celebration of
          </Line>
          <Script className="person">{couple.first}</Script>
          {family(['Granddaughter', 'Daughter'], families.first)}
          <Line className="amp">&amp;</Line>
          <Script className="person">{couple.second}</Script>
          {family(['Grandson', 'Son'], families.second)}
        </>
      ),
    },
    {
      id: 'date',
      title: 'Save the date',
      art: art.paper,
      content: (
        <>
          <Line className="kicker">Save the date</Line>
          <Script className="title">Scratch to Reveal</Script>
          <Line as="div">
            <Scratch date={wedding.date} />
          </Line>
          <Line className="venue">{wedding.venue}</Line>
          <Line as="div">
            <Countdown target={wedding.date} />
          </Line>
        </>
      ),
    },
    ...events.map((event) => ({
      id: event.id,
      title: event.name,
      art: event.art,
      dark: event.dark,
      color: event.color,
      content: (
        <>
          <Line className="kicker">{event.tag}</Line>
          <Script className="title">{event.name}</Script>
          <Divider />
          <Line className="day">{event.date}</Line>
          {event.schedule ? (
            event.schedule.map(([label, time]) => (
              <Line key={label} className="slot">
                {label} • {time}
              </Line>
            ))
          ) : (
            <Line className="lead">{event.time}</Line>
          )}
          <Line className="venue">
            {event.venue}
            {event.address && (
              <>
                <br />
                {event.address}
              </>
            )}
          </Line>
          {event.desc && <Line className="desc">{event.desc}</Line>}
          {event.dress && <Line className="small">Dress code: {event.dress}</Line>}
          {event.map !== false && (
            <Line as="div">
              <a className="pill" href={event.map || mapLink(event.venue)} target="_blank" rel="noreferrer">
                View on map
              </a>
            </Line>
          )}
        </>
      ),
    })),
    {
      id: 'moments',
      title: 'Our moments',
      art: art.moments,
      content: (
        <Line as="div">
          <Gallery photos={gallery} frame={art.moments} caption={<Script className="title">Our Moments</Script>} />
        </Line>
      ),
    },
    {
      id: 'closing',
      title: 'Thank you',
      art: art.closing,
      alt: `${couple.first} and ${couple.second} wedding illustration`,
      content: (
        <>
          <Line className="kicker">With love &amp; gratitude</Line>
          <Script className="title">Thank You</Script>
          <Divider />
          <Line className="desc">for your love and blessings.</Line>
          {names('person')}
          <Line as="div">
            <Blessing />
          </Line>
        </>
      ),
    },
  ];
}
