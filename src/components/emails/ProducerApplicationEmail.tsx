import * as React from 'react';

interface ProducerApplicationEmailProps {
  companyName: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  vatNumber: string;
  certifications?: string;
  message?: string;
}

export const ProducerApplicationEmail: React.FC<Readonly<ProducerApplicationEmailProps>> = ({
  companyName,
  fullName,
  email,
  phone,
  location,
  vatNumber,
  certifications,
  message,
}) => (
  <div style={{
    fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif',
    backgroundColor: '#fcfaf7',
    padding: '40px 20px',
    color: '#28483B'
  }}>
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: '#ffffff',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(40,72,59,0.05)',
      border: '1px solid #ebdabc'
    }}>
      <div style={{
        backgroundColor: '#ebdabc',
        padding: '30px',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Nuova Candidatura Produttore
        </h1>
      </div>
      
      <div style={{ padding: '40px' }}>
        <p style={{ fontSize: '16px', lineHeight: '24px', marginBottom: '30px' }}>
          Hai ricevuto una nuova richiesta di adesione dal programma <strong>Elite 150</strong>.
        </p>
        
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <tr>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontWeight: 'bold', fontSize: '14px', width: '150px' }}>Azienda</td>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>{companyName}</td>
          </tr>
          <tr>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontWeight: 'bold', fontSize: '14px' }}>P. IVA</td>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>{vatNumber}</td>
          </tr>
          <tr>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontWeight: 'bold', fontSize: '14px' }}>Referente</td>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>{fullName}</td>
          </tr>
          <tr>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontWeight: 'bold', fontSize: '14px' }}>Email</td>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>
              <a href={`mailto:${email}`} style={{ color: '#C4622D', textDecoration: 'none' }}>{email}</a>
            </td>
          </tr>
          <tr>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontWeight: 'bold', fontSize: '14px' }}>Telefono</td>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>{phone}</td>
          </tr>
          <tr>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontWeight: 'bold', fontSize: '14px' }}>Località</td>
            <td style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>{location}</td>
          </tr>
        </table>
        
        {certifications && (
          <div style={{ marginTop: '30px' }}>
            <p style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '10px' }}>Certificazioni:</p>
            <div style={{ padding: '20px', backgroundColor: '#fcfaf7', borderRadius: '12px', fontSize: '14px' }}>
              {certifications}
            </div>
          </div>
        )}
        
        {message && (
          <div style={{ marginTop: '30px' }}>
            <p style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '10px' }}>Note Aggiuntive:</p>
            <div style={{ 
              padding: '20px', 
              backgroundColor: '#fcfaf7', 
              borderRadius: '12px', 
              fontSize: '14px', 
              lineHeight: '20px',
              fontStyle: 'italic',
              color: '#555'
            }}>
              {message}
            </div>
          </div>
        )}
        
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Inviato via Evoo Marketplace Launch Page
          </p>
        </div>
      </div>
    </div>
  </div>
);
