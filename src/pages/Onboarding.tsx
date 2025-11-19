import { useNavigate } from 'react-router-dom'
import './Onboarding.css'

function Onboarding() {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/home')
  }

  return (
    <div className="onboarding">
      <div className="onboarding-visual">
        <div className="zigzag-patterns">
          <svg className="zigzag-1" viewBox="0 0 200 100" preserveAspectRatio="none">
            <path d="M0,50 L50,20 L100,80 L150,10 L200,60" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="3" fill="none" />
          </svg>
          <svg className="zigzag-2" viewBox="0 0 200 100" preserveAspectRatio="none">
            <path d="M0,30 L40,70 L80,20 L120,80 L160,40 L200,60" stroke="rgba(200, 150, 255, 0.4)" strokeWidth="2.5" fill="none" />
          </svg>
          <svg className="zigzag-3" viewBox="0 0 200 100" preserveAspectRatio="none">
            <path d="M0,60 L60,20 L120,70 L180,30 L200,50" stroke="rgba(180, 180, 255, 0.35)" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>
      <div className="onboarding-content">
        <h1 className="onboarding-title">Manage What To Do</h1>
        <p className="onboarding-description">
          The best way to manage what you have to do, don't forget your plans
        </p>
        <button className="onboarding-button" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Onboarding

