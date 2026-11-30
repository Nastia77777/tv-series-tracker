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
    
    const [rating, setRating] = useState(5);
    const [review, setReview] = useState('');
    const [formError, setFormError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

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

    const handleSubmitReview = (e) => {
        e.preventDefault(); 
        
        if (rating < 1 || rating > 10) {
            setFormError('The rating must be between 1 and 10.');
            return;
        }
        if (review.trim().length < 10) {
            setFormError('The review must contain at least 10 characters.');
            return;
        }

        setFormError('');
        setSuccessMsg('Thank you! Your feedback has been saved.');
        
        setReview('');
        setRating(5);

        setTimeout(() => setSuccessMsg(''), 3000);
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

                <div style={{ borderTop: '1px solid #ccc', paddingTop: '20px' }}>
                    <h3>Leave a review</h3>
                    <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
                        
                        <label>
                            Review (1-10):
                            <input 
                                type="number" 
                                min="1" 
                                max="10" 
                                value={rating} 
                                onChange={(e) => setRating(Number(e.target.value))}
                                style={{ marginLeft: '10px', padding: '5px', width: '60px' }}
                            />
                        </label>

                        <label>
                            Review:
                            <textarea 
                                value={review}
                                onChange={(e) => setReview(e.target.value)}
                                placeholder="What do you think about this show? (min. 10 characters)"
                                style={{ width: '100%', height: '80px', marginTop: '5px', padding: '5px' }}
                            />
                        </label>

                        {formError && <p style={{ color: 'red', margin: 0 }}>{formError}</p>}
                        
                        {successMsg && <p style={{ color: 'green', margin: 0 }}>{successMsg}</p>}

                        <button type="submit" style={{ padding: '10px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
                            Send review
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};