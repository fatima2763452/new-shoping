import React, { useState , useEffect } from 'react';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';


function SecretToken() {const [token, setToken] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setToken(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save token to localStorage as 'authToken'
    localStorage.setItem('authToken', token);

    switch (token) {
      case '110099': // close
        navigate('/form');
        break;
      case '101010': // Trading Billing System token
        const mockOwner = {
          _id: 'owner_id',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-12345'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner));
        localStorage.setItem('token', mockOwner.token);
        navigate('/form');
        break;
      case '008765': // Duplicate of 101010
        const mockOwner008765 = {
          _id: 'owner_id_008765',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-008765'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner008765));
        localStorage.setItem('token', mockOwner008765.token);
        navigate('/form');
        break;
      case '005432': // Duplicate of 008765
        const mockOwner005432 = {
          _id: 'owner_id_005432',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-005432'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner005432));
        localStorage.setItem('token', mockOwner005432.token);
        navigate('/form');
        break;
      case '567890': // Copy of 008765
        const mockOwner567890 = {
          _id: 'owner_id_567890',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-567890'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner567890));
        localStorage.setItem('token', mockOwner567890.token);
        navigate('/form');
        break;
      case '202020': // Shree Laxmi Trader Pvt. Ltd. token
        const mockOwner202020 = {
          _id: 'owner_id_202020',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-202020'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner202020));
        localStorage.setItem('token', mockOwner202020.token);
        navigate('/form');
        break;
      case '606060': // Dhanlaxmi Brokerage Pvt. Ltd. token
        const mockOwner606060 = {
          _id: 'owner_id_606060',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-606060'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner606060));
        localStorage.setItem('token', mockOwner606060.token);
        navigate('/form');
        break;
      case '707070': // Copy of 606060 token
        const mockOwner707070 = {
          _id: 'owner_id_707070',
          username: '9574074927',
          role: 'owner',
          token: 'mock-owner-token-707070'
        };
        localStorage.setItem('userInfo', JSON.stringify(mockOwner707070));
        localStorage.setItem('token', mockOwner707070.token);
        navigate('/form');
        break;
      case '000000': // close
        navigate('/form');
        break;
      case '330077': 
        navigate('/form');
        break;
      case '440066': 
        navigate('/form');
        break;
      case '000111': // pending
        navigate('/form');
        break;
      case '208030':
        navigate('/form');
        break;
      case '307040':
        navigate('/form');
        break;
      case '809010':
        navigate('/form');
        break;
      // case '109080':               //new
      //   navigate('/form');
      //   break;
      case '778899': //close
        navigate('/form');
        break;
      case '657687':              //new
        navigate('/form');
        break;
      case '434567':              // new
        navigate('/form');
        break;
      case '885533':              // new , close
        navigate('/form');
        break;
      case '995622':              // new , close
        navigate('/form');
        break;
      case '270615':              // new , close
        navigate('/form');
        break;

      case '338011':              // new 8/10/2025, 
        navigate('/form');
        break;

      case '559011':              // new 9/10/2025
        navigate('/form');
        break;

       case '991100':              // new 20/11/2025
        navigate('/form');
        break;

       case '771100':              // new copy of 991100 with Pravin Ratilal
        navigate('/form');
        break;

      case '229900':              // new 20/11/2025
        navigate('/form');
        break;

      case '441906':              // new 20/11/2025
        navigate('/form');
        break;

      // case '302010':              // new 20/11/2025
      //   navigate('/form');
      //   break;

     case '505050':              
      navigate('/form');
      break;

      case '741852':              // new Radhe PVT LTD token
        navigate('/form');
        break;

      case '738479':              // new 
        navigate('/form');
        break;

      case '226699':              // new copy of 991100
        navigate('/form');
        break;

      case '558844':              // new copy of 991100
        navigate('/form');
        break;

      case '212121':              // new copy of 558844
        navigate('/form');
        break;

      case '253035':              // new copy of 991100
        navigate('/form');
        break;

      case '999999':              // new copy of 302010
        navigate('/form');
        break;
      
      case '222222':              // new copy of 302010
        navigate('/form');
        break;

      case '333333':              // new copy of 999999
        navigate('/form');
        break;

      case '444444':              // new copy of 999999
        navigate('/form');
        break;

      default:
        window.location.href = "https://www.amazon.in/Symbol-Premium-Tri-Blend-Trouser-SP-S24-M-CT-101_Dark/dp/B0CSNJPGHK/ref=sr_1_2_sspa?crid=2HRUHNII34DKN&dib=eyJ2IjoiMSJ9.K3MVhSJ3TiulnQ4iDWF9ucRygnrqOYSjFyxaTJ1ZG-ASUD-0tJs0jT8lsLB9wnJrFkJH0MnQpQJrqUyNfiUogxR72zXejYIvFpo0badiVDa1KfRuqqGprO7vo_7kO4JCa7ECGx0gaVGunC0XtpQ9ZDDVwCmMuGsPxShiCNEK8tMJL6I1HBBwp18egjYcA9w5gSAyxCn42Gd1-bmImZVWl8EyqzpMJu_jDefaE9h0qjBi7utOuCz7Xyjl8_69xc3Rx2r-PSlKBj9cRTn1oQ6Q_KB0a8LoWjEyujsESGBwWQo.XS3P6lwbDRtG1hJaXj_5uktffA4UqMAgoXEHGf69-Rs&dib_tag=se&keywords=men%2Bpants&qid=1752401768&sprefix=men%2Bpent%2Caps%2C447&sr=8-2-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1&psc=1";
        break;
    }
  };

  return (
    <div className="container py-4">
      {/* <p><strong>NOTE:</strong> Do not share your token with anyone</p> */}
      <form onSubmit={handleSubmit} className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="token" className="form-label text-muted">Token</label>
          <input
            id="token"
            name="token"
            type="password"
            value={token}
            onChange={handleChange}
            className="form-control text-muted"
          />
        </div>
        <div className="w-100 text-center mt-4">
          <Button
            variant="contained"
            type="submit"
            sx={{ width: { xs: '90%', sm: '90%', md: '20%' }, mx: 'auto' }}
          >
            Submit &amp; Continue
          </Button>
        </div>
      </form>
    </div>
  );
}

export default SecretToken;
