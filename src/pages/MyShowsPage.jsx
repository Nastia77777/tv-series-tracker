import { useState } from "react";
import { Link } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const MyShowsPage =() => {
    const [myShows, setMyShows] = useLocalStorage ('my-shows', []);

    const [filter, setFilter] = useState ('All');

    const handleRemove = (id) => {
        const updatedShows = myShows.filter(show => show.id !== id);
        setMyShows(updatedShows);
    };

    const filteredShows = filter === 'All'
    ? myShows
    :myShows.filter(show=> show.status === filter);

    return(
        <div>
            <h1> My Shows</h1>

            <div style={{marginBottom: '20px'}}>
                <label style={{marginRight:'10px'}}>Filter by status: </label>
                <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}
                >
                    <option value="All">All</option>
                    <option value="Watching">Watching</option>
                    <option value="Viewed">Viewed</option>
                    <option value="Dropped">Dropped</option>
                </select>

            </div>
            {myShows.lenght ===0 && (
                <p>You haven't added any TV series yet. <Link to="/">Go to search</Link></p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {filteredShows.map(show =>(
                    <div key={show.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px', borderRadius: '8px', position: 'relative' }}>
                        <button
                        onClick={() => handleRemove(show.id)}
                        style={{ position: 'absolute', top: '5px', right: '5px', backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '50%', width: '25px', height: '25px', cursor: 'pointer' }}
                        title="Delete"
                        >
                           x 
                        </button>

                        {show.image ? (
                            <img src={show.image} alt={show.name} style={{ width: '100%', borderRadius: '4px' }} />
                        ) : (
                            <div style={{ height: '280px', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No photo</div>
                        )}

                        <h3 style={{ fontSize: '16px', margin: '10px 0' }}>{show.name}</h3>
                        <span style={{
                            display: 'inline-block', 
                            padding: '4px 8px', 
                            borderRadius: '4px', 
                            fontSize: '12px',
                            backgroundColor: show.status === 'Watching' ? '#ffc107' : show.status === 'Viewed' ? '#28a745' : '#dc3545',
                            color: 'white'
                        }}>
                            {show.status}
                        </span>

                        <div style={{ marginTop: '10px' }}>
                            <Link to={`/show/${show.id}`} style={{ fontSize: '14px', color: '#007bff' }}>Read more</Link>
                        </div>

                    </div>
                ) 
                )}
            </div>
        </div>
    );
};