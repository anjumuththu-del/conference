import { useNavigate } from "react-router-dom";
import "../assets/events.css";

function Events(){

const navigate = useNavigate();

const events = [

{
title:"AI Conference",
date:"20 July 2026",
time:"10:00 AM",
location:"Chennai",
seats:"120 Seats Available"
},

{
title:"Web Development Summit",
date:"22 July 2026",
time:"11:30 AM",
location:"Coimbatore",
seats:"90 Seats Available"
},

{
title:"Data Science Workshop",
date:"25 July 2026",
time:"9:00 AM",
location:"Bangalore",
seats:"75 Seats Available"
},

{
title:"Cloud Computing Seminar",
date:"28 July 2026",
time:"2:00 PM",
location:"Hyderabad",
seats:"60 Seats Available"
},

{
title:"Cyber Security Conference",
date:"30 July 2026",
time:"3:30 PM",
location:"Mumbai",
seats:"80 Seats Available"
},

{
title:"Machine Learning Bootcamp",
date:"2 Aug 2026",
time:"9:30 AM",
location:"Pune",
seats:"100 Seats Available"
},

{
title:"Blockchain Technology Meetup",
date:"5 Aug 2026",
time:"11:00 AM",
location:"Delhi",
seats:"70 Seats Available"
},

{
title:"UI UX Design Workshop",
date:"8 Aug 2026",
time:"2:30 PM",
location:"Bangalore",
seats:"65 Seats Available"
}

];

return(

<div className="events-container">

<h2 className="events-title">Upcoming Events</h2>

<div className="events-grid">

{events.map((event,index)=>(

<div className="event-card" key={index}>

<div className="event-content">

<h3>{event.title}</h3>

<p>📅 {event.date}</p>
<p>⏰ {event.time}</p>
<p>📍 {event.location}</p>
<p>🎟 {event.seats}</p>

<button
className="register-btn"
onClick={()=>navigate("/register-event")}

>

Register </button>

</div>

</div>

))}

</div>

</div>

)

}

export default Events;
