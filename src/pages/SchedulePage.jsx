import { useEffect, useState } from 'react';
import { getSchedule } from '../services/tvmazeApi';
import { Link } from 'react-router-dom';

export const SchedulePage = () => {
  const [schedule, setSchedule] = useState([]);
  const [country, setCountry] = useState('US'); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSchedule(country);
        setSchedule(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [country]);


  return (
    <div>
      <h1>Schedule for today</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px' }}>Select a country: </label>
        <select 
          value={country} 
          onChange={(e) => setCountry(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="US">USA (US)</option>
          <option value="GB">Great Britain (GB)</option>
          <option value="CA">Canada (CA)</option>
          <option value="JP">Japan (JP)</option>
          <option value="DE">Germany (DE)</option>
        </select>
      </div>

      {loading && <p>Loading schedule...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {!loading && !error && schedule.length === 0 && (
        <p>As of today, there are no scheduled episode releases in this country.</p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {schedule.map((item) => (
          <div key={item.id} style={{ display: 'flex', gap: '15px', border: '1px solid #ddd', padding: '10px', borderRadius: '8px', alignItems: 'center' }}>
            {item.show.image && (
              <img src={item.show.image.medium} alt={item.show.name} style={{ width: '80px', borderRadius: '4px' }} />
            )}
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>{item.show.name}</h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>
                <strong>Episode:</strong> {item.name} (Season {item.season}, Episode {item.number})
              </p>
              <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>
                <strong>Time:</strong> {item.airtime} | <strong>Channel:</strong> {item.show.network ? item.show.network.name : 'Unknown'}
              </p>
              <Link to={`/show/${item.show.id}`} style={{ fontSize: '14px' }}>More about the series</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};