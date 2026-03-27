import React from 'react'
import clock from '../assets/clock-regular-full.svg'
import people from '../assets/people-group-solid-full.svg'
import callendar from '../assets/calendar-regular-full.svg'

export const TrainingCard = () => {
  return <div className="training-card">
        <h2 style={{ fontSize: '20px', margin: '0' ,}}>Upper Body Strength</h2>
        <p style={{ color:'#525252', fontSize: '16px', marginTop: '4%', }}>Focus on building upper body muscle strength with compound movements ...</p>
        <div className="training-card-elements">
            <div style={{ display:'flex',
                flexDirection:'row',
                alignItems:'center',
                gap:'5px',
                color: '#525252',
            }}>
                <img className="icon"src={clock} alt="clock" />
                <p>8 weeks</p>
            </div>
            <div style={{ display:'flex',
                flexDirection:'row',
                alignItems:'center',
                gap:'5px',
                color: '#525252',
            }}>
                <img className="icon"src={people} alt="people" />
                <p>8-15 exercises</p>
            </div>
            <div style={{ display:'flex',
                flexDirection:'row',
                alignItems:'center',
                gap:'5px',
                color: '#525252',
            }}>
                <img className="icon"src={callendar} alt="calendar" />
                <p>Mar 15, 2025</p>
            </div>
        </div>
        <div className="buttons">
            <button className='use'>Use Training</button>
            <button className="edit">Edit</button>
        </div>
    </div>;
}
