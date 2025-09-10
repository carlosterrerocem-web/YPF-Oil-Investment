import React, { useState, useEffect } from 'react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, name: "Juan Pérez", email: "usuario@email.com", password: "password123", balance: 5000, plan: "premium", joinDate: "01/01/2024", role: "user" },
    { id: 2, name: "Admin User", email: "admin@ypf.com", password: "admin123", balance: 10000, plan: "vip", joinDate: "01/01/2024", role: "admin" }
  ]);
  const [planPrices, setPlanPrices] = useState({
    basico: 1000,
    premium: 5000,
    vip: 10000
  });
  const [bankingData, setBankingData] = useState({
    name: "Juan Pérez",
    bank: "Banco de la Nación Argentina",
    account: "1234567890",
    cbu: "0000000000000000000000",
    image: null
  });
  const [brokerLink, setBrokerLink] = useState("#");
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    referido: ''
  });

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'admin') {
        document.body.classList.add('user-admin');
        document.body.classList.remove('user-normal');
      } else {
        document.body.classList.add('user-normal');
        document.body.classList.remove('user-admin');
      }
    }
  }, [currentUser]);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    if (page === 'deposito') {
      setSelectedPaymentMethod('');
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === loginData.email && u.password === loginData.password);
    if (user) {
      setCurrentUser(user);
      setCurrentPage('dashboard');
    } else {
      alert('Credenciales incorrectas. Intenta nuevamente.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const newUser = {
      id: users.length + 1,
      name: `${registerData.nombre} ${registerData.apellido}`,
      email: registerData.email,
      password: registerData.password,
      balance: 0,
      plan: null,
      joinDate: new Date().toLocaleDateString('es-AR'),
      role: 'user'
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setCurrentPage('dashboard');
    setRegisterData({
      nombre: '',
      apellido: '',
      email: '',
      password: '',
      referido: ''
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
    document.body.classList.remove('user-admin', 'user-normal');
  };

  const selectPaymentMethod = (method) => {
    setSelectedPaymentMethod(method);
    if (method === 'transferencia') {
      setLoading(true);
      setLoadingMessage("Se están generando los datos de un gerente de finanzas (esto tomará de 3-5 minutos)");
      setTimeout(() => {
        setLoading(false);
      }, 5000);
    }
  };

  const handleCardPayment = (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMessage("Estamos realizando tu inversión, esto puede tardar unos minutos...");
    setTimeout(() => {
      setLoading(false);
      const isSuccess = Math.random() > 0.3;
      if (isSuccess) {
        alert("Pago realizado con éxito. El administrador activará tu plan pronto.");
      } else {
        alert("Pago rechazado. Por favor, intenta con otro método de pago.");
      }
    }, 3000);
  };

  const handleTransfer = (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMessage("Procesando tu solicitud...");
    setTimeout(() => {
      setLoading(false);
      alert("Datos de transferencia recibidos. El administrador revisará tu solicitud.");
    }, 3000);
  };

  const handleWithdrawal = (e) => {
    e.preventDefault();
    const amount = parseFloat(e.target.elements['withdrawal-amount'].value);
    if (amount > currentUser.balance) {
      alert("No tienes saldo suficiente para realizar este retiro.");
      return;
    }
    setLoading(true);
    setLoadingMessage("Procesando tu retiro...");
    setTimeout(() => {
      setLoading(false);
      alert("Retiro realizado con éxito. Los fondos llegarán en 24-48 horas.");
      const updatedUsers = users.map(u => 
        u.id === currentUser.id ? { ...u, balance: u.balance - amount } : u
      );
      setUsers(updatedUsers);
      setCurrentUser({ ...currentUser, balance: currentUser.balance - amount });
    }, 2500);
  };

  const updatePlanPrices = () => {
    alert("Precios de planes actualizados correctamente.");
  };

  const updateBankingData = () => {
    alert("Datos bancarios actualizados correctamente.");
  };

  const updateUserBalance = (userId, newBalance) => {
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, balance: parseFloat(newBalance) } : u
    );
    setUsers(updatedUsers);
    if (currentUser && currentUser.id === userId) {
      setCurrentUser({ ...currentUser, balance: parseFloat(newBalance) });
    }
  };

  const changeUserPassword = (userId, newPassword) => {
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, password: newPassword } : u
    );
    setUsers(updatedUsers);
  };

  const activateUserPlan = (userId, planType) => {
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, plan: planType } : u
    );
    setUsers(updatedUsers);
    if (currentUser && currentUser.id === userId) {
      setCurrentUser({ ...currentUser, plan: planType });
    }
    alert(`Plan ${planType} activado para el usuario.`);
  };

  const updateBrokerLink = () => {
    alert("URL del broker actualizada correctamente.");
  };

  const continueToBroker = () => {
    if (window.confirm("¿Estás seguro de que deseas continuar con tu inversión en el broker?")) {
      setLoading(true);
      setLoadingMessage("Redirigiendo al broker...");
      setTimeout(() => {
        setLoading(false);
        alert("¡Felicidades por realizar tu inversión! Ahora te dirigirás al broker asociado para continuar.");
        window.open(brokerLink, '_blank');
      }, 1500);
    }
  };

  const calculateTotalEarnings = () => {
    if (!currentUser || !currentUser.plan) return 0;
    const planMultiplier = currentUser.plan === 'basico' ? 0.05 : currentUser.plan === 'premium' ? 0.08 : 0.12;
    return currentUser.balance * planMultiplier;
  };

  const renderLanding = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://placehold.co/1200x1800/000000/FFFFFF?text=YPF+Gas+Station" 
          alt="YPF Gas Station" 
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wider">YPF</div>
          <div className="text-xl md:text-2xl text-blue-200 mb-6">Oil Fund</div>
        </div>
        
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white border-opacity-20">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Invierte en la empresa energética líder de América Latina
          </h1>
          <p className="text-lg text-blue-100 mb-6 leading-relaxed">
            YPF es la petrolera más grande y sólida de Argentina, con una historia de más de 90 años de liderazgo en la industria energética. 
            Ahora puedes formar parte de su crecimiento y obtener retornos significativos invirtiendo en sus acciones.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-600 bg-opacity-30 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">20+</div>
              <div className="text-sm text-blue-100">Años de rentabilidad</div>
            </div>
            <div className="bg-blue-600 bg-opacity-30 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">15%</div>
              <div className="text-sm text-blue-100">Rentabilidad promedio anual</div>
            </div>
            <div className="bg-blue-600 bg-opacity-30 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">1M+</div>
              <div className="text-sm text-blue-100">Clientes satisfechos</div>
            </div>
          </div>
          
          <p className="text-blue-100 text-sm mb-4">
            Con nuestra plataforma, puedes invertir desde $1000 ARS y comenzar a ganar con las acciones de YPF.
            Nuestro sistema seguro y fácil de usar te permite gestionar tus inversiones desde cualquier dispositivo.
          </p>
        </div>
        
        <button 
          onClick={() => navigateTo('login')}
          className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Comenzar a Invertir
        </button>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="text-blue-200 text-xs">© 2024 YPF Oil Fund - Todos los derechos reservados</p>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="page active" id="dashboard">
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h1 className="text-xl font-bold text-blue-800 mb-2">Panel de Control</h1>
        <p className="text-blue-600 text-sm">Bienvenido a tu área de inversiones</p>
      </div>
      <div className="bg-white border-2 border-blue-300 rounded-xl p-4 mb-4 shadow-lg text-center">
        <h2 className="text-lg font-bold text-blue-800 mb-3">Mi Inversión</h2>
        <div className="text-2xl font-extrabold text-blue-600 mb-3">
          ${currentUser?.balance?.toLocaleString('es-AR', { minimumFractionDigits: 2 })} ARS
        </div>
        <div className="mb-4">
          <h3 className="text-base font-semibold text-gray-700">Ganancias Totales</h3>
          <div className="text-xl font-bold text-green-600">
            ${calculateTotalEarnings().toLocaleString('es-AR', { minimumFractionDigits: 2 })} ARS
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
            onClick={() => navigateTo('planes')}
          >
            Ver Planes
          </button>
          <button 
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
            onClick={() => navigateTo('deposito')}
          >
            Invertir Ahora
          </button>
        </div>
      </div>
      <div id="active-plans-container">
        <h2 className="text-lg font-bold text-blue-800 mb-3">Planes Activos</h2>
        {currentUser?.plan ? (
          <div className="bg-gradient-to-r from-blue-300 to-blue-600 text-white p-4 rounded-lg mb-4">
            <h3 className="text-lg font-bold mb-2">Plan {currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1)} Activo</h3>
            <p className="mb-1 text-sm">Inversión: ${currentUser.balance.toLocaleString()} ARS</p>
            <p className="mb-3 text-sm">Rentabilidad estimada: {currentUser.plan === 'basico' ? '5%' : currentUser.plan === 'premium' ? '8%' : '12%'} mensual</p>
            <button 
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg transition-transform transform hover:scale-105 text-sm"
              onClick={continueToBroker}
            >
              Continuar con mi inversión
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <p className="text-gray-600 text-sm">No tienes planes activos. <button onClick={() => navigateTo('planes')} className="text-blue-600 font-semibold">Selecciona un plan de inversión</button> para comenzar.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderPlanes = () => (
    <div className="page" id="planes">
      <button 
        className="flex items-center text-blue-600 font-semibold mb-3 hover:text-blue-800 text-sm"
        onClick={() => navigateTo('dashboard')}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver al inicio
      </button>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h1 className="text-xl font-bold text-blue-800 mb-2">Planes de Inversión</h1>
        <p className="text-blue-600 text-sm">Elige el plan que mejor se adapte a tus objetivos</p>
      </div>
      <div className="flex justify-center items-center text-blue-600 mb-4 text-xs">
        <svg className="w-3 h-3 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Desliza para ver más planes
        <svg className="w-3 h-3 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {Object.entries(planPrices).map(([planType, price]) => (
          <div 
            key={planType} 
            className="bg-white border-2 border-blue-300 rounded-xl p-4 shadow-lg text-center hover:transform hover:translate-y-[-2px] transition-transform"
          >
            <h3 className="text-lg font-bold text-blue-600 mb-2">
              Plan {planType.charAt(0).toUpperCase() + planType.slice(1)}
            </h3>
            <div className="text-xl font-extrabold text-blue-800 mb-3">
              ${price.toLocaleString()} ARS
            </div>
            <ul className="text-left mb-4 space-y-1 text-sm">
              <li className="border-b border-gray-200 pb-1">Rentabilidad: {planType === 'basico' ? '5%' : planType === 'premium' ? '8%' : '12%'} mensual</li>
              <li className="border-b border-gray-200 pb-1">Duración: {planType === 'basico' ? '6 meses' : planType === 'premium' ? '12 meses' : '24 meses'}</li>
              <li className="border-b border-gray-200 pb-1">Retiros {planType === 'basico' ? 'limitados' : planType === 'premium' ? 'flexibles' : 'ilimitados'}</li>
              <li className="pb-1">Soporte {planType === 'basico' ? 'estándar' : planType === 'premium' ? 'prioritario' : '24/7'}</li>
            </ul>
            <button 
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg w-full transition-transform transform hover:scale-105 text-sm"
              onClick={() => navigateTo('deposito')}
            >
              Seleccionar
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDeposito = () => (
    <div className="page" id="deposito">
      <button 
        className="flex items-center text-blue-600 font-semibold mb-3 hover:text-blue-800 text-sm"
        onClick={() => navigateTo('planes')}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver a planes
      </button>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h1 className="text-xl font-bold text-blue-800 mb-2">Realizar Depósito</h1>
        <p className="text-blue-600 text-sm">Aumenta tu inversión con fondos adicionales</p>
      </div>
      {!selectedPaymentMethod && (
        <div className="bg-white rounded-xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-blue-800 mb-3">Selecciona método de pago</h3>
          <div className="grid grid-cols-1 gap-3">
            <div 
              className="border-2 border-blue-300 rounded-lg p-4 text-center cursor-pointer hover:bg-blue-50 transition-colors"
              onClick={() => selectPaymentMethod('transferencia')}
            >
              <div className="text-2xl mb-2">🏦</div>
              <div className="text-base font-semibold">Transferencia Bancaria</div>
            </div>
            <div 
              className="border-2 border-blue-300 rounded-lg p-4 text-center cursor-pointer hover:bg-blue-50 transition-colors"
              onClick={() => selectPaymentMethod('tarjeta')}
            >
              <div className="text-2xl mb-2">💳</div>
              <div className="text-base font-semibold">Tarjeta de Crédito/Débito</div>
            </div>
          </div>
        </div>
      )}
      {selectedPaymentMethod === 'transferencia' && !loading && (
        <div className="tab-content" id="transferencia-form">
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <h3 className="text-lg font-bold text-blue-800 mb-3">Datos para Transferencia</h3>
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <p className="font-semibold text-gray-700 mb-1 text-sm">Beneficiario: {bankingData.name}</p>
              <p className="font-semibold text-gray-700 mb-1 text-sm">Banco: {bankingData.bank}</p>
              <p className="font-semibold text-gray-700 mb-1 text-sm">Cuenta: {bankingData.account}</p>
              <p className="font-semibold text-gray-700 text-sm">CBU/Alias: {bankingData.cbu}</p>
            </div>
            <form onSubmit={handleTransfer}>
              <div className="mb-3">
                <label htmlFor="monto" className="block text-xs font-semibold text-blue-800 mb-1">Monto a depositar (ARS)</label>
                <input 
                  type="number" 
                  id="monto" 
                  className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                  placeholder="Ingrese el monto" 
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="comprobante" className="block text-xs font-semibold text-blue-800 mb-1">Comprobante de transferencia</label>
                <input 
                  type="file" 
                  id="comprobante" 
                  className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                  accept="image/*" 
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
              >
                Solicitar Depósito
              </button>
            </form>
          </div>
        </div>
      )}
      {selectedPaymentMethod === 'tarjeta' && (
        <div className="tab-content" id="tarjeta-form">
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <h3 className="text-lg font-bold text-blue-800 mb-3">Pago con Tarjeta</h3>
            <form onSubmit={handleCardPayment}>
              <div className="grid grid-cols-1 gap-3 mb-3">
                <div>
                  <label htmlFor="card-number" className="block text-xs font-semibold text-blue-800 mb-1">Número de Tarjeta</label>
                  <input 
                    type="text" 
                    id="card-number" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="1234 5678 9012 3456" 
                    required
                  />
                </div>
                <div>
                  <label htmlFor="card-name" className="block text-xs font-semibold text-blue-800 mb-1">Nombre en la Tarjeta</label>
                  <input 
                    type="text" 
                    id="card-name" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="Juan Pérez" 
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 mb-3">
                <div>
                  <label htmlFor="card-expiry" className="block text-xs font-semibold text-blue-800 mb-1">Fecha de Expiración</label>
                  <input 
                    type="text" 
                    id="card-expiry" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="MM/AA" 
                    required
                  />
                </div>
                <div>
                  <label htmlFor="card-cvv" className="block text-xs font-semibold text-blue-800 mb-1">CVV</label>
                  <input 
                    type="text" 
                    id="card-cvv" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="123" 
                    required
                  />
                </div>
                <div>
                  <label htmlFor="card-amount" className="block text-xs font-semibold text-blue-800 mb-1">Monto (ARS)</label>
                  <input 
                    type="number" 
                    id="card-amount" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="Ingrese el monto" 
                    required
                  />
                </div>
              </div>
              <div className="mb-3">
                <label htmlFor="card-address" className="block text-xs font-semibold text-blue-800 mb-1">Dirección</label>
                <input 
                  type="text" 
                  id="card-address" 
                  className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                  placeholder="Ingrese su dirección" 
                  required
                />
              </div>
              <div className="grid grid-cols-1 gap-3 mb-3">
                <div>
                  <label htmlFor="card-zip" className="block text-xs font-semibold text-blue-800 mb-1">Código Postal</label>
                  <input 
                    type="text" 
                    id="card-zip" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="Código postal" 
                    required
                  />
                </div>
                <div>
                  <label htmlFor="card-city" className="block text-xs font-semibold text-blue-800 mb-1">Ciudad</label>
                  <input 
                    type="text" 
                    id="card-city" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="Ciudad" 
                    required
                  />
                </div>
                <div>
                  <label htmlFor="card-country" className="block text-xs font-semibold text-blue-800 mb-1">País</label>
                  <input 
                    type="text" 
                    id="card-country" 
                    className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
                    placeholder="País" 
                    required
                  />
                </div>
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
              >
                Realizar Pago
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  const renderRetiro = () => (
    <div className="page" id="retiro">
      <button 
        className="flex items-center text-blue-600 font-semibold mb-3 hover:text-blue-800 text-sm"
        onClick={() => navigateTo('dashboard')}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver al inicio
      </button>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h1 className="text-xl font-bold text-blue-800 mb-2">Retiro de Fondos</h1>
        <p className="text-blue-600 text-sm">Retira tus ganancias o parte de tu inversión</p>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <form onSubmit={handleWithdrawal}>
          <div className="mb-3">
            <label htmlFor="withdrawal-amount" className="block text-xs font-semibold text-blue-800 mb-1">Monto a retirar (ARS)</label>
            <input 
              type="number" 
              id="withdrawal-amount" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              placeholder="Ingrese el monto" 
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="withdrawal-method" className="block text-xs font-semibold text-blue-800 mb-1">Método de retiro</label>
            <select 
              id="withdrawal-method" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              required
            >
              <option value="">Seleccione método</option>
              <option value="transferencia">Transferencia bancaria</option>
              <option value="paypal">PayPal</option>
              <option value="cripto">Criptomonedas</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="withdrawal-details" className="block text-xs font-semibold text-blue-800 mb-1">Detalles (número de cuenta, email, etc.)</label>
            <input 
              type="text" 
              id="withdrawal-details" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              placeholder="Ingrese los detalles según el método seleccionado" 
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
          >
            Sistema Retiro
          </button>
        </form>
      </div>
    </div>
  );

  const renderPerfil = () => (
    <div className="page" id="perfil">
      <button 
        className="flex items-center text-blue-600 font-semibold mb-3 hover:text-blue-800 text-sm"
        onClick={() => navigateTo('dashboard')}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver al inicio
      </button>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h1 className="text-xl font-bold text-blue-800 mb-2">Mi Perfil</h1>
        <p className="text-blue-600 text-sm">Gestiona tu información personal</p>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <div className="text-center mb-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-blue-800">{currentUser?.name}</h3>
          <p className="text-blue-600 text-sm">{currentUser?.email}</p>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <div className="font-semibold text-gray-700 text-sm">Nombre completo</div>
            <div className="text-gray-900 text-sm">{currentUser?.name}</div>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <div className="font-semibold text-gray-700 text-sm">Correo electrónico</div>
            <div className="text-gray-900 text-sm">{currentUser?.email}</div>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <div className="font-semibold text-gray-700 text-sm">Fecha de registro</div>
            <div className="text-gray-900 text-sm">{currentUser?.joinDate}</div>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <div className="font-semibold text-gray-700 text-sm">Saldo actual</div>
            <div className="text-blue-600 font-bold text-sm">${currentUser?.balance?.toLocaleString('es-AR', { minimumFractionDigits: 2 })} ARS</div>
          </div>
          <div className="flex justify-between items-center py-2">
            <div className="font-semibold text-gray-700 text-sm">Plan actual</div>
            <div className="text-blue-600 font-bold text-sm">{currentUser?.plan ? currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1) : "Sin plan activo"}</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdmin = () => (
    <div className="page admin-only" id="admin">
      <button 
        className="flex items-center text-blue-600 font-semibold mb-3 hover:text-blue-800 text-sm"
        onClick={() => navigateTo('dashboard')}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver al inicio
      </button>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h1 className="text-xl font-bold text-blue-800 mb-2">Panel de Administración</h1>
        <p className="text-blue-600 text-sm">Gestiona usuarios, planes y transacciones</p>
      </div>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h3 className="text-lg font-bold text-blue-800 mb-3">Gestión de Planes</h3>
        <div className="space-y-3">
          <div>
            <label htmlFor="edit-plan-basico" className="block text-xs font-semibold text-blue-800 mb-1">Precio Plan Básico (ARS)</label>
            <input 
              type="number" 
              id="edit-plan-basico" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={planPrices.basico}
            />
          </div>
          <div>
            <label htmlFor="edit-plan-premium" className="block text-xs font-semibold text-blue-800 mb-1">Precio Plan Premium (ARS)</label>
            <input 
              type="number" 
              id="edit-plan-premium" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={planPrices.premium}
            />
          </div>
          <div>
            <label htmlFor="edit-plan-vip" className="block text-xs font-semibold text-blue-800 mb-1">Precio Plan VIP (ARS)</label>
            <input 
              type="number" 
              id="edit-plan-vip" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={planPrices.vip}
            />
          </div>
          <button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
            onClick={updatePlanPrices}
          >
            Actualizar Precios
          </button>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h3 className="text-lg font-bold text-blue-800 mb-3">Datos Bancarios</h3>
        <div className="space-y-3">
          <div>
            <label htmlFor="admin-name" className="block text-xs font-semibold text-blue-800 mb-1">Nombre del Beneficiario</label>
            <input 
              type="text" 
              id="admin-name" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={bankingData.name}
            />
          </div>
          <div>
            <label htmlFor="admin-bank" className="block text-xs font-semibold text-blue-800 mb-1">Banco</label>
            <input 
              type="text" 
              id="admin-bank" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={bankingData.bank}
            />
          </div>
          <div>
            <label htmlFor="admin-account" className="block text-xs font-semibold text-blue-800 mb-1">Número de Cuenta</label>
            <input 
              type="text" 
              id="admin-account" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={bankingData.account}
            />
          </div>
          <div>
            <label htmlFor="admin-cbu" className="block text-xs font-semibold text-blue-800 mb-1">CBU/Alias</label>
            <input 
              type="text" 
              id="admin-cbu" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              defaultValue={bankingData.cbu}
            />
          </div>
          <div>
            <label htmlFor="admin-image" className="block text-xs font-semibold text-blue-800 mb-1">Imagen de Comprobante (Opcional)</label>
            <input 
              type="file" 
              id="admin-image" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              accept="image/*"
            />
          </div>
          <button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
            onClick={updateBankingData}
          >
            Guardar Datos
          </button>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4 mb-4 shadow-lg">
        <h3 className="text-lg font-bold text-blue-800 mb-3">Gestión de Usuarios</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-2 text-left">Nombre</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Saldo</th>
                <th className="p-2 text-left">Plan</th>
                <th className="p-2 text-left">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.filter(user => user.role !== 'admin').map(user => (
                <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-2">{user.name}</td>
                  <td className="p-2">{user.email}</td>
                  <td className="p-2">${user.balance.toFixed(2)} ARS</td>
                  <td className="p-2">{user.plan || "Ninguno"}</td>
                  <td className="p-2">
                    <div className="flex flex-col gap-1">
                      <input
                        type="number"
                        defaultValue={user.balance}
                        className="p-1 border border-gray-300 rounded text-xs w-20"
                        onBlur={(e) => updateUserBalance(user.id, e.target.value)}
                      />
                      <select
                        className="p-1 border border-gray-300 rounded text-xs"
                        defaultValue={user.plan || ""}
                        onChange={(e) => activateUserPlan(user.id, e.target.value)}
                      >
                        <option value="">Sin plan</option>
                        <option value="basico">Básico</option>
                        <option value="premium">Premium</option>
                        <option value="vip">VIP</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Nueva contraseña"
                        className="p-1 border border-gray-300 rounded text-xs"
                        onBlur={(e) => e.target.value && changeUserPassword(user.id, e.target.value)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <h3 className="text-lg font-bold text-blue-800 mb-3">Configuración de Broker</h3>
        <div className="space-y-3">
          <div>
            <label htmlFor="broker-link" className="block text-xs font-semibold text-blue-800 mb-1">URL del Broker</label>
            <input 
              type="url" 
              id="broker-link" 
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" 
              placeholder="https://ejemplo.com"
              defaultValue={brokerLink}
              onChange={(e) => setBrokerLink(e.target.value)}
            />
          </div>
          <button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 text-sm"
            onClick={updateBrokerLink}
          >
            Guardar URL
          </button>
        </div>
      </div>
    </div>
  );

  const renderLogin = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="text-3xl font-bold text-blue-800 mb-2">YPF</div>
          <h2 className="text-xl font-semibold text-gray-800">Iniciar Sesión</h2>
          <p className="text-blue-600 text-sm">Bienvenido a YPF Oil Fund</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-blue-800 mb-1">Correo electrónico</label>
            <input
              type="email"
              id="login-email"
              value={loginData.email}
              onChange={(e) => setLoginData({...loginData, email: e.target.value})}
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              placeholder="tu.email@ejemplo.com"
              required
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-blue-800 mb-1">Contraseña</label>
            <input
              type="password"
              id="login-password"
              value={loginData.password}
              onChange={(e) => setLoginData({...loginData, password: e.target.value})}
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm"
          >
            Iniciar Sesión
          </button>
        </form>
        <p className="text-center mt-4 text-gray-600 text-xs">
          ¿No tienes cuenta?{' '}
          <button
            onClick={() => setCurrentPage('register')}
            className="text-blue-600 hover:text-blue-800 font-semibold transition-colors"
          >
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  );

  const renderRegister = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="text-3xl font-bold text-blue-800 mb-2">YPF</div>
          <h2 className="text-xl font-semibold text-gray-800">Registro</h2>
          <p className="text-blue-600 text-sm">Crea tu cuenta en YPF Oil Fund</p>
        </div>
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label htmlFor="nombre" className="block text-xs font-semibold text-blue-800 mb-1">Nombre</label>
              <input
                type="text"
                id="nombre"
                value={registerData.nombre}
                onChange={(e) => setRegisterData({...registerData, nombre: e.target.value})}
                className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Ingresa tu nombre"
                required
              />
            </div>
            <div>
              <label htmlFor="apellido" className="block text-xs font-semibold text-blue-800 mb-1">Apellido</label>
              <input
                type="text"
                id="apellido"
                value={registerData.apellido}
                onChange={(e) => setRegisterData({...registerData, apellido: e.target.value})}
                className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Ingresa tu apellido"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-blue-800 mb-1">Correo electrónico</label>
            <input
              type="email"
              id="email"
              value={registerData.email}
              onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              placeholder="tu.email@ejemplo.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-blue-800 mb-1">Contraseña</label>
            <input
              type="password"
              id="password"
              value={registerData.password}
              onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              placeholder="Crea una contraseña segura"
              required
            />
          </div>
          <div>
            <label htmlFor="referido" className="block text-xs font-semibold text-blue-800 mb-1">Código de referido (opcional)</label>
            <input
              type="text"
              id="referido"
              value={registerData.referido}
              onChange={(e) => setRegisterData({...registerData, referido: e.target.value})}
              className="w-full p-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              placeholder="Ingresa código de referido"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="terminos"
              className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              required
            />
            <label htmlFor="terminos" className="ml-2 block text-xs text-gray-700">
              Acepto los{' '}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                términos y condiciones
              </a>
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm"
          >
            Crear Cuenta
          </button>
        </form>
        <p className="text-center mt-4 text-gray-600 text-xs">
          ¿Ya tienes cuenta?{' '}
          <button
            onClick={() => setCurrentPage('login')}
            className="text-blue-600 hover:text-blue-800 font-semibold transition-colors"
          >
            Inicia sesión aquí
          </button>
        </p>
      </div>
    </div>
  );

  if (currentPage === 'landing') {
    return renderLanding();
  }
  if (currentPage === 'login') {
    return renderLogin();
  }
  if (currentPage === 'register') {
    return renderRegister();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="flex justify-between items-center p-3">
          <div className="text-xl font-bold">YPF</div>
          <button 
            className="p-2 rounded-lg hover:bg-blue-800 transition-colors"
            onClick={toggleMenu}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>
      
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-gradient-to-b from-blue-900 to-blue-600 text-white p-4 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <div className="text-xl font-bold">YPF</div>
            <button 
              className="p-2 rounded-lg hover:bg-blue-800 transition-colors"
              onClick={toggleMenu}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav>
            <ul className="space-y-3">
              <li>
                <button 
                  className={`w-full text-left p-3 rounded-lg transition-colors ${currentPage === 'dashboard' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                  onClick={() => navigateTo('dashboard')}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Inicio
                  </div>
                </button>
              </li>
              <li>
                <button 
                  className={`w-full text-left p-3 rounded-lg transition-colors ${currentPage === 'planes' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                  onClick={() => navigateTo('planes')}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Planes
                  </div>
                </button>
              </li>
              <li>
                <button 
                  className={`w-full text-left p-3 rounded-lg transition-colors ${currentPage === 'deposito' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                  onClick={() => navigateTo('deposito')}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Depósito
                  </div>
                </button>
              </li>
              <li>
                <button 
                  className={`w-full text-left p-3 rounded-lg transition-colors ${currentPage === 'retiro' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                  onClick={() => navigateTo('retiro')}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Retiro
                  </div>
                </button>
              </li>
              <li>
                <button 
                  className={`w-full text-left p-3 rounded-lg transition-colors ${currentPage === 'perfil' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                  onClick={() => navigateTo('perfil')}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Perfil
                  </div>
                </button>
              </li>
              {currentUser?.role === 'admin' && (
                <li>
                  <button 
                    className={`w-full text-left p-3 rounded-lg transition-colors ${currentPage === 'admin' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                    onClick={() => navigateTo('admin')}
                  >
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      </svg>
                      Administrador
                    </div>
                  </button>
                </li>
              )}
              <li>
                <button 
                  className="w-full text-left p-3 rounded-lg hover:bg-blue-800 transition-colors text-red-200"
                  onClick={handleLogout}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Cerrar Sesión
                  </div>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
      
      {/* Main Content */}
      <main className="container mx-auto px-3 py-4 max-w-md">
        {currentPage === 'dashboard' && renderDashboard()}
        {currentPage === 'planes' && renderPlanes()}
        {currentPage === 'deposito' && renderDeposito()}
        {currentPage === 'retiro' && renderRetiro()}
        {currentPage === 'perfil' && renderPerfil()}
        {currentPage === 'admin' && renderAdmin()}
      </main>
      
      {/* Footer */}
      <footer className="text-center py-4 text-blue-600 text-xs">
        <p>© 2024 YPF Oil Fund - Todos los derechos reservados</p>
      </footer>
      
      {/* Loading Screen */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 text-center shadow-2xl">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-3"></div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">{loadingMessage}</h2>
            <p className="text-gray-600 text-sm">Esto puede tardar unos minutos...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;