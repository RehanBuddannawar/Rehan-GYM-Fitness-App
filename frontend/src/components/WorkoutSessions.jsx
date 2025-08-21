import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
          Unleash your full potential with our signature workout sessions. Each program is 
          scientifically designed to maximize performance, torch calories, and build lasting 
          strength. Train smarter, sweat harder, and achieve results you never thought possible.
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Join our high-energy bootcamps led by expert trainers. From fat-burning cardio to 
          strength conditioning, these programs are built to help you achieve your goals faster
        </p>
        <div className="bootcamps">
          <div>
            <h4>🔥 HIIT Blast Bootcamp</h4>
            <p>
              Explosive high-intensity intervals to burn fat, boost metabolism, and build endurance.
            </p>
          </div>
          <div>
            <h4>💪 Strength & Conditioning</h4>
            <p>
              Focus on muscle building, core strength, and power training with expert guidance.
            </p>
          </div>
          <div>
            <h4>🧘 Mind & Body Balance</h4>
            <p>
              A mix of yoga, pilates, and stretching sessions to improve flexibility and reduce stress.
            </p>
          </div>
          <div>
            <h4>🚴 Spin & Sweat Challenge</h4>
            <p>
              A high-energy cycling program to boost stamina, burn fat, and keep your heart healthy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
