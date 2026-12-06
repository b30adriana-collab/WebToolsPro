import React, { useState } from 'react';

const UrlShortenerTool = () => {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const shortenUrl = async (url) => {
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // Using Bitly API as an example (you'll need to set up your own API keys)
      const response = await fetch('https://api-ssl.bitly.com/v4/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer YOUR_BITLY_API_KEY',
        },
        body: JSON.stringify({
          long_url: url
        })
      });

      const data = await response.json();
      if (response.ok) {
        setShortUrl(data.link);
      } else {
        setError(`Error: ${data.message}`);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="tool-container">
      <h3>URL Shortener</h3>
      <p>Shorten long URLs to make them easier to share</p>
      
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter long URL here"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          className="input-field"
        />
        <button
          onClick={() => shortenUrl(longUrl)}
          disabled={isLoading}
          className="btn"
        >
          {isLoading ? 'Shortening...' : 'Shorten'}
        </button>
      </div>
      
      {shortUrl && (
        <div className="result">
          <p><strong>Shortened URL:</strong> <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a></p>
        </div>
      )}
      
      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default UrlShortenerTool;