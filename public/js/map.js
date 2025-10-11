
    mapboxgl.accessToken =mapToken;
    // const map = new mapboxgl.Map({
    //     container: 'map', // container ID
    //     style:"mapbox://styles/mapbox/streets-v12",
    //     center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    //     zoom: 9 // starting zoom
    // });

    //     console.log(coordinates);
    // const marker = new mapboxgl.Marker({color :"red"})
    //     .setLngLat(coordinates)
    //     .setPopup = new mapboxgl.Popup({offset:25 })
    // .setHTML("<h1>Hello World!</h1>")
    // .addTo(map);

      
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        style:"mapbox://styles/mapbox/streets-v12",
        center:listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });
 
       // Create a default Marker and add it to the map.
    const marker = new mapboxgl.Marker({ color: 'red' }) // Marker color
        .setLngLat(listing.geometry.coordinates) // Marker [lng, lat] coordinates
        .setPopup( new mapboxgl.Popup({offset: 25})
        .setHTML(`<h4> ${listing.title} </h4><p>Exact Location will be provided after booking! </p>`))
        .addTo(map);