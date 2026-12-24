import React from 'react';
import { getImageUrl } from '../util/imageUtils';

const EventItem = ({ event }) => (
  <a
    href={event.link}
    className="eventLink"
    target="_blank"
    rel="noreferrer"
    aria-label={`Visit ${event.title} event page`}
  >
    <div className="event-item">
      <div className="event-image-col">
        <img
          src={getImageUrl(event.imageId, 800)}
          alt={`${event.title} event`}
          className="event-image"
          loading="lazy"
        />
      </div>
      <div className="event-details-col">
        <h2 className="eventTitle">{event.title}</h2>
        <p className="eventDate">{event.date}</p>
        <p className="eventLocation">{event.location}</p>
        <p className="eventCity">{event.city}</p>
        <p className="eventBooth">{event.booth}</p>
      </div>
    </div>
  </a>
);

const Events = () => {
  // Store clean Google Drive file IDs only
  const events = [
    {
      title: 'The National Bridal Market Chicago',
      date: 'August 16th - 18th',
      location: '222 Merchandise Mart Plaza',
      city: 'Chicago, IL 60654',
      booth: '7th Floor - Booth 1094',
      link: 'https://www.nationalbridalmarket.com/',
      imageId: '13Mbt9ZkMlxkqKlqf9AyRXiIzVOYHEBMu',
    },
    {
      title: 'Melange de Blanc',
      date: 'October 13th - 15th',
      location: '601 West 26th Street',
      city: 'New York, NY 10001',
      booth: '3rd Floor',
      link: 'https://www.melangedeblanc.com/',
      imageId: '1HXlxR6p9DTqw70aLaWKrp4a1sb8eHJtE',
    },
  ];

  if (!events.length) {
    return <div className="pageBody">No upcoming events</div>;
  }

  return (
    <div className="pageBody">
      <div className="event-header">
        <img
          src="https://ik.imagekit.io/r596hampx/eventMain.jpg?tr=w-1200,q-80"
          alt="Upcoming Events banner"
          className="event-header-image"
          loading="lazy"
        />
        <h1 className="event-header-title">Upcoming Events</h1>
      </div>
      <div className="container">
        <div className="event-container">
          {events.map((event) => (
            <EventItem key={event.title} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;