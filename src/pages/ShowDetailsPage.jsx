import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getShowDetails } from '../services/tvmazeApi';
import { useLocalStorage } from "../hooks/useLocalStorage";

export const ShowDetailsPage =()=> {
    const {id} =useParams();
    const [show, setShow] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [myShows, setMyShows] = useLocalStorage('my-shows', []);

    useEffect(() => {
        const fetchDetails = async () =>{
            try{
                setLoading(true);
                const data = await getShowDetails(id);
                setShow(data);
            } catch (err) {
                setError(err.message);
            } finally{
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    const handleSaveStatus = (status) => {
        const existingShow = myShows.find((s) => s.id === show.id);

        if (existingShow) {
            setMyShows (
                myShows.map((s) => (s.id === show.id ? {...s, status} :s))
            );
            alert (`The status of the series "${show.name}" has been changed to "${status}"`);
        } else {
            const newShow ={
                id: show.id,
                name: show.name,
                image: show.image ? show.image.medium : null,
                status: status,
            };
            setMyShows([...myShows, newShow]);
            alert(`Series "${show.name}" added to the list with status "${status}"`);
        }
    };

    if (loading) return <p>Loading details...</p>;
    if (error) return <p style={{color:'red'}}>Error: {error}</p>;
    if (!show) return <p>Show not found</p>;

    return (
        <div style={{display: 'flex', gap:'20px', marginTop: '20px'}}>
            <div style={{flex: '0 0 300px'}}>
                {show.image ? (
                    <img src={show.image.original} alt={show.name} style={{width: '100%', borderRadius:'8px'}} />
                ) : (
                    <div style={{height:'400px', backgroundColor:'#eee', display:'flex', alignItems:'center', justifyContent:'center'}}>No photos found</div>
                )
            }
            </div>

            <div style={{flex: '1'}}>
                <h1>{show.name}</h1>
                <p><strong>Genres:</strong> {show.genres.join(', ') || 'Not specified'}</p>
                <p><strong>Rating:</strong> {show.rating.average ? `${show.rating.average} / 10` : 'There is none'}</p>

                <div dangerouslySetInnerHTML={{__html: show.summary}} style={{marginBottom: '20px'}} />

                <h3>Add to list:</h3>
                <div style={{display:'flex', gap: '10px', marginBottom:'20px'}}>
                    <button onClick={()=> handleSaveStatus('Watching')} style={{padding:'10px', cursor:'pointer'}}>Watching</button>
                    <button onClick={()=> handleSaveStatus('Viewed')} style={{padding:'10px', cursor:'pointer'}}>Viewed</button>
                    <button onClick={()=> handleSaveStatus('Dropped')} style={{padding:'10px', cursor:'pointer'}}>Dropped</button>

                </div>


            </div>
        </div>
    );
};