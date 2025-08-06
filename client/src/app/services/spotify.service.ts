import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ArtistData } from '../data/artist-data';
import { AlbumData } from '../data/album-data';
import { TrackData } from '../data/track-data';
import { ResourceData } from '../data/resource-data';
import { ProfileData } from '../data/profile-data';
import { TrackFeature } from '../data/track-feature';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
	expressBaseUrl:string = 'http://localhost:8888';

  constructor(private http:HttpClient) { }

  private sendRequestToExpress(endpoint:string):Promise<any> {
    //TODO: use the injected http Service to make a get request to the Express endpoint and return the response.
    //the http service works similarly to fetch(). It may be useful to call .toPromise() on any responses.
    //update the return to instead return a Promise with the data from the Express server
    var response = this.http.get(this.expressBaseUrl + endpoint).toPromise()
    return response;
  }

  aboutMe():Promise<ProfileData> {
    //This line is sending a request to express, which returns a promise with some data. We're then parsing the data 
    return this.sendRequestToExpress('/me').then((data) => {
      return new ProfileData(data);
    });
  }

  searchFor(category:string, resource:string):Promise<ResourceData[]> {
    //TODO: identify the search endpoint in the express webserver (routes/index.js) and send the request to express.
    //Make sure you're encoding the resource with encodeURIComponent().
    //Depending on the category (artist, track, album), return an array of that type of data.
    //JavaScript's "map" function might be useful for this, but there are other ways of building the array.

    
    var encodeResource = encodeURIComponent(resource)
    if(category == "artist"){
      return this.sendRequestToExpress('/search/' + category + "/" + encodeResource).then((data) => {
        var map1 = data['artists']['items'].map(x => new ArtistData(x))
        return map1;
      })
    }
    else if(category == "album"){
      return this.sendRequestToExpress('/search/' + category + "/" + encodeResource).then((data) => {
        var map1 = data['albums']['items'].map(x => new AlbumData(x))
        return map1;
      })
    }
    else if(category == "track"){
      return this.sendRequestToExpress('/search/' + category + "/" + encodeResource).then((data) => {
        var map1 = data['tracks']['items'].map(x => new TrackData(x))
        return map1;
      })
    }

    return null;
    
  
  }

  getArtist(artistId:string):Promise<ArtistData> {
    //TODO: use the artist endpoint to make a request to express.
    //Again, you may need to encode the artistId.

    var id = encodeURIComponent(artistId)
    return this.sendRequestToExpress('/artist/' + id).then((data) => {
      return new ArtistData(data);
    });

  }

  getRelatedArtists(artistId:string):Promise<ArtistData[]> {
    //TODO: use the related artist endpoint to make a request to express and return an array of artist data.
    var id = encodeURIComponent(artistId)
    return this.sendRequestToExpress('/artist-related-artists/' + id).then((data) => {
      console.log(data)
      var map1 = data['artists'].map(x => new ArtistData(x))
      return map1;
    })
  }

  getTopTracksForArtist(artistId:string):Promise<TrackData[]> {
    //TODO: use the top tracks endpoint to make a request to express.
    
    var id = encodeURIComponent(artistId)
    return this.sendRequestToExpress('/artist-top-tracks/' + id).then((data) => {
        var map1 = data['tracks'].map(x => new TrackData(x))
        return map1;
    });
   
  }

  getAlbumsForArtist(artistId:string):Promise<AlbumData[]> {
    //TODO: use the albums for an artist endpoint to make a request to express.
    
    var id = encodeURIComponent(artistId)
    return this.sendRequestToExpress('/artist-albums/' + id).then((data) => {
      console.log(data)
      var map1 = data['items'].map(x => new AlbumData(x))
      return map1;
    })
  }

  getAlbum(albumId:string):Promise<AlbumData> {
    //TODO: use the album endpoint to make a request to express.
    var id = encodeURIComponent(albumId)
    return this.sendRequestToExpress('/album/' + id).then((data) => {
      return new AlbumData(data);
    });

  }

  getTracksForAlbum(albumId:string):Promise<TrackData[]> {
    //TODO: use the tracks for album endpoint to make a request to express.
    var id = encodeURIComponent(albumId)
    return this.sendRequestToExpress('/album-tracks/' + id).then((data) => {
        var map1 = data['items'].map(x => new TrackData(x))
        return map1;
    });
  }

  getTrack(trackId:string):Promise<TrackData> {
    //TODO: use the track endpoint to make a request to express.
    var id = encodeURIComponent(trackId)
    return this.sendRequestToExpress('/track/' + id).then((data) => {
      return new TrackData(data);
    });
  }

  getAudioFeaturesForTrack(trackId:string):Promise<TrackFeature[]> {
    //TODO: use the audio features for track endpoint to make a request to express.
    var id = encodeURIComponent(trackId)
    return this.sendRequestToExpress('/track-audio-features/' + id).then((data) => {
      var arr = []
      for(var key in data)
      {
        if(data.hasOwnProperty(key))
        {
          arr.push(new TrackFeature(key, data[key]))
        }
      }
      console.log(arr)

      var map1 = arr.filter(x => TrackFeature.FeatureTypes.includes(x.name)).map(x => x)
      return map1;
    })
  }
  
}
