import { Calendar1 } from "lucide-react";
import { useState } from "react";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'

export default function CalendarItem() {
    const localizer = momentLocalizer(moment)
    const [newEvent, setNewEvent] = useState({ label: "", value: "" });
    const [value, setValue] = useState(dayjs());
    const navigate = useNavigate();
    const myEventsList = [
        {
            title: 'اجتماع مع الفريق',
            start: new Date(2025, 8, 28, 10, 0),
            end: new Date(2025, 8, 28, 11, 0),
        },
        {
            title: 'مكالمة عميل',
            start: new Date(2025, 8, 29, 14, 30),
            end: new Date(2025, 8, 29, 15, 30),
        },
    ];
    return (
        <div className="p-4">
            <Calendar
                localizer={localizer}
                events={myEventsList}
                startAccessor="start"
                endAccessor="end"
                views={["month", "week", "day"]}
                defaultView="month"
                defaultDate={new Date()}
                style={{ height: "600px" }}
                rtl
                onSelectEvent={(event) => setSelectedEvent(event)}
            />
        </div>
    );
}
