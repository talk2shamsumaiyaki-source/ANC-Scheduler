import React, { useState, useMemo, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Appointment } from '../types';

const CalendarDay: React.FC<{ 
    day: number; 
    fullDate: Date;
    isToday: boolean; 
    hasAppointment: boolean; 
    isSelected: boolean; 
    isOutsideMonth: boolean;
    onClick: (date: Date) => void;
}> = ({ day, fullDate, isToday, hasAppointment, isSelected, isOutsideMonth, onClick }) => {
    const dayNumberClasses = [
        'flex', 'items-center', 'justify-center', 'w-10', 'h-10', 'rounded-full', 'text-base',
    ];

    if (isSelected && !isOutsideMonth) {
        dayNumberClasses.push('bg-teal-500', 'text-slate-900', 'font-bold');
    } else if (isToday) {
        dayNumberClasses.push('text-teal-400', 'font-bold', 'ring-2', 'ring-teal-500/50');
    }

    const cellClasses = [
        'relative', 'h-16', 'flex', 'items-center', 'justify-center',
    ];
    if (isOutsideMonth) {
        cellClasses.push('text-slate-600');
    } else {
        cellClasses.push('cursor-pointer', 'hover:bg-slate-700/50', 'transition-colors');
    }
    
    const appointmentIndicator = hasAppointment && !isOutsideMonth
        ? <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
        : null;

    return (
        <div className={cellClasses.join(' ')} onClick={() => !isOutsideMonth && onClick(fullDate)}>
            <div className={dayNumberClasses.join(' ')}>{day}</div>
            {appointmentIndicator}
        </div>
    );
};

const CircularProgressUnit: React.FC<{ value: number; maxValue: number; label: string }> = ({ value, maxValue, label }) => {
    const size = 96;
    const strokeWidth = 6;
    const radius = (size / 2) - (strokeWidth / 2);
    const circumference = 2 * Math.PI * radius;
    const progress = value / maxValue;
    const offset = circumference * (1 - progress);

    return (
        <div className="flex flex-col items-center text-center w-24">
            <div className="relative" style={{ width: size, height: size }}>
                <svg className="w-full h-full" viewBox={`0 0 ${size} ${size}`}>
                    <circle
                        className="text-slate-700"
                        strokeWidth={strokeWidth}
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx={size/2}
                        cy={size/2}
                    />
                    <circle
                        className="text-pink-500"
                        strokeWidth={strokeWidth}
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx={size/2}
                        cy={size/2}
                        strokeLinecap="round"
                        style={{
                            strokeDasharray: circumference,
                            strokeDashoffset: offset,
                            transform: 'rotate(-90deg)',
                            transformOrigin: '50% 50%',
                            transition: 'stroke-dashoffset 0.3s linear'
                        }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-teal-300 tabular-nums">
                        {value.toString().padStart(2, '0')}
                    </span>
                </div>
            </div>
            <span className="text-xs text-gray-400 uppercase tracking-widest mt-2">{label}</span>
        </div>
    );
};

const StaticUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => {
    const size = 96;
    const strokeWidth = 6;
    const radius = (size / 2) - (strokeWidth / 2);
    return (
     <div className="flex flex-col items-center text-center w-24">
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
             <svg className="w-full h-full absolute" viewBox={`0 0 ${size} ${size}`}>
                <circle
                    className="text-slate-700"
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size/2}
                    cy={size/2}
                />
            </svg>
            <span className="text-2xl font-bold text-teal-300 z-10 tabular-nums">{value}</span>
        </div>
        <span className="text-xs text-gray-400 uppercase tracking-widest mt-2">{label}</span>
    </div>
    );
};


const Scheduler: React.FC<{ dailyTip: string }> = ({ dailyTip }) => {
    const [appointments, setAppointments] = useLocalStorage<Appointment[]>('appointments', []);
    const [viewDate, setViewDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
    const [time, setTime] = useState('10:00');
    const [notes, setNotes] = useState('');
    const [isFormVisible, setIsFormVisible] = useState(false);

    const [nextAppointment, setNextAppointment] = useState<Appointment | null>(null);
    const [timeRemaining, setTimeRemaining] = useState<{ days: number, hours: number, minutes: number, seconds: number } | null>(null);

    const today = useMemo(() => {
        const d = new Date();
        d.setHours(0,0,0,0);
        return d;
    }, []);

    // Effect to find the next upcoming appointment
    useEffect(() => {
        const now = new Date();
        const upcoming = appointments
            .map(app => {
                const appDate = new Date(app.date);
                const [hours, minutes] = app.time.split(':');
                appDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
                return { ...app, dateTime: appDate };
            })
            .filter(app => app.dateTime > now)
            .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());

        setNextAppointment(upcoming.length > 0 ? upcoming[0] : null);
    }, [appointments]);

    // Effect to run the countdown timer
    useEffect(() => {
        if (!nextAppointment) {
            setTimeRemaining(null);
            return;
        }

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const appDate = new Date(nextAppointment.date);
            // FIX: Rename `hours` and `minutes` to avoid redeclaration conflict with time remaining variables.
            const [appointmentHours, appointmentMinutes] = nextAppointment.time.split(':');
            appDate.setHours(parseInt(appointmentHours), parseInt(appointmentMinutes), 0, 0);
            const targetTime = appDate.getTime();
            
            const distance = targetTime - now;

            if (distance < 0) {
                clearInterval(interval);
                setTimeRemaining(null);
                // Force a re-check for the next appointment
                const now = new Date();
                 const upcoming = appointments
                    .map(app => {
                        const appDate = new Date(app.date);
                        const [hours, minutes] = app.time.split(':');
                        appDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
                        return { ...app, dateTime: appDate };
                    })
                    .filter(app => app.dateTime > now)
                    .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());

                setNextAppointment(upcoming.length > 0 ? upcoming[0] : null);
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            setTimeRemaining({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(interval);
    }, [nextAppointment, appointments]);

    const appointmentDates = useMemo(() => appointments.map(a => new Date(a.date).toDateString()), [appointments]);
    const appointmentsForSelectedDate = useMemo(() =>
        appointments
            .filter(a => selectedDate && new Date(a.date).toDateString() === selectedDate.toDateString())
            .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
        [appointments, selectedDate]
    );

    const handleAddAppointment = () => {
        if (!selectedDate) return;
        const newAppointment: Appointment = {
            id: Date.now().toString(),
            date: selectedDate.toISOString(),
            time,
            notes,
            createdAt: new Date().toISOString(),
        };
        setAppointments([...appointments, newAppointment]);
        setNotes('');
        setIsFormVisible(false);
    };

    const handleDeleteAppointment = (id: string) => {
        setAppointments(appointments.filter(a => a.id !== id));
    };

    const generateICS = (appointment: Appointment) => {
        const eventDate = new Date(appointment.date);
        const [hours, minutes] = appointment.time.split(':');
        eventDate.setUTCHours(parseInt(hours), parseInt(minutes));
        
        const startDate = eventDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        const endDate = new Date(eventDate.getTime() + 60 * 60 * 1000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//ANC-Scheduler//EN',
            'BEGIN:VEVENT',
            `UID:${appointment.id}@anc-scheduler.app`,
            `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'}`,
            `DTSTART:${startDate}`,
            `DTEND:${endDate}`,
            'SUMMARY:Antenatal Care Appointment',
            `DESCRIPTION:${appointment.notes.replace(/\n/g, '\\n')}`,
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ANC_Appointment_${new Date(appointment.date).toLocaleDateString()}.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    
    const renderCalendar = () => {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();

        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        const lastDayOfPrevMonth = new Date(year, month, 0);

        const daysInMonth = lastDayOfMonth.getDate();
        const firstDayWeekday = firstDayOfMonth.getDay(); // 0 (Sun) to 6 (Sat)

        const days = [];

        // Days from previous month
        for (let i = firstDayWeekday; i > 0; i--) {
            const day = lastDayOfPrevMonth.getDate() - i + 1;
            const date = new Date(year, month - 1, day);
            days.push(
                <CalendarDay
                    key={date.toISOString()}
                    day={day}
                    fullDate={date}
                    isToday={false}
                    hasAppointment={false}
                    isSelected={false}
                    isOutsideMonth={true}
                    onClick={setSelectedDate}
                />
            );
        }

        // Days of current month
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            const dateString = date.toDateString();
            days.push(
                <CalendarDay
                    key={date.toISOString()}
                    day={i}
                    fullDate={date}
                    isToday={dateString === today.toDateString()}
                    hasAppointment={appointmentDates.includes(dateString)}
                    isSelected={selectedDate?.toDateString() === dateString}
                    isOutsideMonth={false}
                    onClick={setSelectedDate}
                />
            );
        }

        // Days from next month
        const totalCells = days.length;
        for (let i = 1; i <= 42 - totalCells; i++) {
            const date = new Date(year, month + 1, i);
             days.push(
                <CalendarDay
                    key={date.toISOString()}
                    day={i}
                    fullDate={date}
                    isToday={false}
                    hasAppointment={false}
                    isSelected={false}
                    isOutsideMonth={true}
                    onClick={setSelectedDate}
                />
            );
        }
        return days;
    };
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-teal-300">ANC Scheduler</h1>

            {timeRemaining ? (
                 <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 animate-[pulse_5s_cubic-bezier(0.4,0,0.6,1)_infinite]">
                    <h2 className="font-semibold text-teal-400 mb-1 text-center">Next Appointment In:</h2>
                    <p className="text-xs text-gray-400 text-center mb-4">{nextAppointment ? `${new Date(nextAppointment.date).toLocaleDateString()} at ${nextAppointment.time}`: ''}</p>
                    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-6">
                        <StaticUnit value={timeRemaining.days} label="Days" />
                        <CircularProgressUnit value={timeRemaining.hours} maxValue={24} label="Hours" />
                        <CircularProgressUnit value={timeRemaining.minutes} maxValue={60} label="Minutes" />
                        <CircularProgressUnit value={timeRemaining.seconds} maxValue={60} label="Seconds" />
                    </div>
                </div>
            ) : (
                <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                     <p className="text-center text-gray-400">No upcoming appointments scheduled.</p>
                </div>
            )}

             <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <h2 className="font-semibold text-teal-400 mb-2">Daily Health Tip</h2>
                <p className="text-gray-300 text-sm">{dailyTip}</p>
            </div>
            
            <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-bold text-lg text-teal-300">{viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1))} className="p-1.5 rounded-full hover:bg-slate-700 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button onClick={() => { setViewDate(new Date()); setSelectedDate(new Date()); }} className="text-sm font-semibold px-3 py-1 rounded-md hover:bg-slate-700 transition-colors">
                            Today
                        </button>
                        <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1))} className="p-1.5 rounded-full hover:bg-slate-700 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-7 text-center border-t border-slate-700">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => <div key={day} className="text-sm font-bold text-gray-400 py-2">{day}</div>)}
                </div>
                 <div className="grid grid-cols-7 text-center">
                    {renderCalendar()}
                </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <div className="flex justify-between items-center">
                     <h2 className="font-semibold text-teal-400">
                        {selectedDate ? `Appointments for ${selectedDate.toLocaleDateString()}` : 'Select a date'}
                    </h2>
                     <button 
                        onClick={() => setIsFormVisible(!isFormVisible)}
                        className="bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors"
                    >
                        {isFormVisible ? 'Cancel' : 'Add New'}
                    </button>
                </div>
                {isFormVisible && (
                     <div className="mt-4 space-y-3 animate-fade-in">
                        <div>
                             <label htmlFor="time" className="block text-sm font-medium text-gray-300">Time</label>
                             <input type="time" id="time" value={time} onChange={e => setTime(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-2" />
                        </div>
                        <div>
                             <label htmlFor="notes" className="block text-sm font-medium text-gray-300">Notes</label>
                             <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-2" placeholder="e.g., Questions for the doctor"></textarea>
                        </div>
                        <button onClick={handleAddAppointment} className="w-full bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors">
                            Save Appointment
                        </button>
                    </div>
                )}
                <div className="mt-4">
                    {appointmentsForSelectedDate.length > 0 ? (
                        <ul className="space-y-2">
                            {appointmentsForSelectedDate.map(app => (
                                <li key={app.id} className="p-3 bg-slate-700/50 rounded-lg flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-teal-300">{app.time}</p>
                                        <p className="text-sm text-gray-300 whitespace-pre-wrap">{app.notes}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <button onClick={() => handleDeleteAppointment(app.id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                                        <button onClick={() => generateICS(app)} className="text-blue-400 hover:text-blue-300 text-xs">Add to Calendar</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-center text-gray-400 py-4">No appointments for this day.</p>
                    )}
                </div>
            </div>

        </div>
    );
};

export default Scheduler;