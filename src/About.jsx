export default function About() {
    return (
        <main className="about-page">
            <section className="about-section">
                <h1>About Weather App</h1>
                <p>
                    This Weather App is a simple web application that allows users to check the current weather conditions for any city in the world. It provides information such as temperature, humidity, wind speed, pressure, and cloud cover. The app also allows users to switch between metric and imperial units for temperature and wind speed.
                </p>
                <p>
                    The app is built using React for the user interface, React Router for page navigation, Axios for API requests, and CSS for styling. It utilizes the OpenWeatherMap API to fetch real-time weather data based on the selected city. The app is designed to be responsive and user-friendly, making it easy for users to access weather information on both desktop and mobile devices.
                </p>
                <p>
                    Whether you're planning your day, checking the weather for travel, or just curious about the current conditions in your city, this Weather App provides a convenient and reliable way to stay informed about the weather.
                </p>
            </section>
        </main>
    );
}
