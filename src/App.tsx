import ServiceCard from './components/ServiceCard';

function App(){
  return (
    <div>
      <h1>Merchant Onboarding Studio</h1>
      <h2>Select your services</h2>
      <ServiceCard 
        title="Product Page Button" 
        description="Enable checkout directly from product pages." />
      <ServiceCard 
        title="Shopping Cart" 
        description="Allow customers to add items to their cart." />
      <ServiceCard 
        title="Checkout" 
        description="Provide a seamless checkout experience." />
    </div>
  )
}

export default App;