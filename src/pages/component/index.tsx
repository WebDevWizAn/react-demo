import './index.css'
import Card from '../../components/Card'

const Component = () => {
  return(
    <div className='components'>
        <Card title="Card 1" subtitle={"Subtitle 1"}>
            <p>Card 1 Content</p>
        </Card>
        <Card title="Card 2">
            <p>Card 2 Content</p>
        </Card>
        <Card title="Card 3">
            <p>Card 3 Content</p>
        </Card>
    </div>
  )
}

export default Component