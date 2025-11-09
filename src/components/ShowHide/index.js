import './index.css'
import {Component} from 'react'

class ShowHide extends Component {
  state = {
    first: false,
    last: false,
  }

  firstName = () => {
    this.setState(prevState => ({
      first: !prevState.first,
    }))
  }

  lastName = () => {
    this.setState(prevState => ({
      last: !prevState.last,
    }))
  }

  render() {
    const {first, last} = this.state
    return (
      <div className="bg">
        <div className="container">
          <h1 className="heading">Show/Hide</h1>
          <div className="subs-container">
            <div className="sub-container">
              <button className="button" type="button" onClick={this.firstName}>
                Show/Hide Firstname
              </button>
              {first && (
                <div className="output">
                  <p>Joe</p>
                </div>
              )}
            </div>
            <div className="sub-container">
              <button className="button" type="button" onClick={this.lastName}>
                Show/Hide Lastname
              </button>
              {last && (
                <div className="output">
                  <p>Jonas</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default ShowHide
