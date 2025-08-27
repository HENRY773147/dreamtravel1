/*import "./TripStyles.css"
import TripData from "./TripData";
import Trip1 from "../assets/germany.jpg";
import Trip2 from "../assets/switzerland.jpg";
import Trip3 from "../assets/norway.jpg";

function Trip() {
    return (
        <div className="trip">
            <h1>Recent Trips</h1>
            <p>You can discover unique destinations using google Maps.</p>
            <div className="tripcard">
                <TripData
                imgs = {Trip1}
                heading = "Trip in Germany"
                text = "No holiday in Germany is complete without a visit to the capital, Berlin. The iconic city offers a wide range of museums on German history: Learn more about the former East and West Berlin (e.g. in the DDR Museum), stroll along the River Spree on a sunny afternoon in spring or fall. "
                />

                <TripData
                imgs = {Trip2}
                heading = "Trip in Switzerland"
                text = "Tiny, multilingual Switzerland packs a lot into its landlocked borders: glittering lakes, sky-high peaks, postcard-perfect villages, world-class museums. Get a taste of it all with the Grand Tour, a 1,000-mile route that takes you to the medieval old city of Bern, towering Jungfraujoch, the iconic Matterhorn, and 42 other must-sees."
                />

                <TripData
                imgs = {Trip3}
                heading = "Trip in Norway"
                text = "With sparkling fjords lacing its coastline and soaring mountains dotting its interior, Norway could rightfully claim to be one of the world's most beautiful countries. A progressive society, thriving cultural scene, and free camping in most areas make Norway a great place to visit."
                />
            </div>
        </div>
        
    )
}

export default Trip;*/

import "./TripStyles.css"
import TripData from "./TripData";
import Trip1 from "../assets/horton.jpg";
import Trip2 from "../assets/pinnawala.jpg";
import Trip3 from "../assets/mirissa.jpg";
import Fes1 from "../assets/katharagama.jpg";
import Fes2 from "../assets/dalada.jpg";
import Fes3 from "../assets/siripa.jpg";


function Trip() {
    return (
        <div className="trip">
            <h1>Recent Trips</h1>
            <p>You can discover unique destinations using google Maps.</p>
            <div className="tripcard">
                <TripData
                imgs = {Trip1}
                heading = "Trip in Horton Plains"
                text = "Horton Plains National Park, located in Sri Lanka’s Central Highlands, is a breathtaking destination for nature lovers and trekkers. This UNESCO World Heritage Site, at 2,100–2,300 meters above sea level, features misty grasslands, cloud forests, and stunning viewpoints like World’s End, a dramatic 1,200-meter escarpment drop. The 9-km loop trail also includes Baker’s Falls and diverse wildlife like sambar deer. Ideal for early morning visits to avoid crowds and catch clear views, it’s a 3-hour drive from Kandy or Nuwara Eliya, offering a serene escape into Sri Lanka’s rugged beauty."
                />

                <TripData
                imgs = {Trip2}
                heading = "Trip in Pinnawala"
                text = "Pinnawala Elephant Orphanage, located in Pinnawala, Sri Lanka, is a unique sanctuary dedicated to caring for orphaned and injured elephants. Established in 1975, it’s home to around 70 elephants, offering travelers a chance to see these gentle giants up close. Visitors can watch daily feeding sessions and the elephants bathing in the nearby Ma Oya River, a highlight for families. Just an hour’s drive from Kandy, it’s an ethical stop to learn about elephant conservation, though early visits are recommended to avoid crowds."
                />

                <TripData
                imgs = {Trip3}
                heading = "Trip in Mirissa"
                text = "Mirissa, a picturesque beach town on Sri Lanka’s south coast, is a haven for travelers seeking sun, sea, and serenity. Known for its crescent-shaped beach with golden sand and turquoise waters, it’s perfect for swimming, surfing, and whale-watching tours (November to April). The laid-back vibe, vibrant beach cafes, and stunning sunsets make it ideal for relaxation. Don’t miss Coconut Tree Hill for iconic views. Easily accessible from Galle (1-hour drive), Mirissa blends tropical charm with lively nightlife, appealing to backpackers and families alike."
                />
            </div>

        
            <h1>Popular Festivals</h1>
            <p>Sri Lanka’s most beloved festivals, each brimming with color, culture, and emotion.</p>
            <div className="tripcard">
                <TripData
                imgs = {Fes1}
                heading = "Katharagama Festival"
                text = "in June-July."
                />

                <TripData
                imgs = {Fes2}
                heading = "Dalada Perahara"
                text = "in August."
                />

                <TripData
                imgs = {Fes3}
                heading = "Siripada Festival"
                text = "in December to March."
                />

                
        </div>
        </div>
        
        
    )
}

export default Trip;