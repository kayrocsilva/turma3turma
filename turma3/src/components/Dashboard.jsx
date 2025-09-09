import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../firebase';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadUserImages();
    }
  }, [user]);

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  const loadUserImages = async () => {
    try {
      setLoading(true);
      
      const imagesRef = collection(db, 'users', user.uid, 'images');
      const q = query(imagesRef, orderBy('createdAt', 'desc'));
      
      const querySnapshot = await getDocs(q);
      
      const imagesData = [];
      querySnapshot.forEach((doc) => {
        imagesData.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setImages(imagesData);
    } catch (error) {
      console.error('Erro ao carregar imagens:', error);
      alert('Erro ao carregar imagens do Firestore.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file || !user) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione apenas arquivos de imagem.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 2MB para armazenamento direto.');
      return;
    }

    try {
      setUploading(true);
      
      const base64Data = await fileToBase64(file);
      
      const imageData = {
        name: file.name,
        data: base64Data,
        size: file.size,
        type: file.type,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      await addDoc(collection(db, 'users', user.uid, 'images'), imageData);
      await loadUserImages();
      
      alert('Imagem salva com sucesso no Firestore!');
      event.target.value = '';
      
    } catch (error) {
      console.error('Erro ao salvar imagem:', error);
      alert('Erro ao salvar a imagem.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteImage = async (image) => {
    if (!window.confirm(`Tem certeza que deseja excluir a imagem "${image.name}"?`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'users', user.uid, 'images', image.id));
      setImages(images.filter(img => img.id !== image.id));
      alert('Imagem excluída com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir imagem:', error);
      alert('Erro ao excluir a imagem.');
    }
  };

  const handleDeleteAllImages = async () => {
    if (images.length === 0) {
      alert('Não há imagens para excluir.');
      return;
    }

    if (!window.confirm('Tem certeza que deseja excluir TODAS as imagens?')) {
      return;
    }

    try {
      for (const image of images) {
        await deleteDoc(doc(db, 'users', user.uid, 'images', image.id));
      }
      
      setImages([]);
      alert('Todas as imagens foram excluídas com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir imagens:', error);
      alert('Erro ao excluir as imagens.');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Carregando suas imagens...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        
        {/* HEADER */}
        <div className="dashboard-header">
          <div className="header-flex">
            <div className="header-info">
              <h1 className="dashboard-title">Dashboard</h1>
              <p className="user-info">
                <strong>Usuário logado:</strong> {user?.email}
              </p>
              <span className="feature-badge">
                ✅ Imagens salvas diretamente no Firestore (base64)
              </span>
            </div>

            <div className="action-buttons">
              <label className="upload-btn">
                <span className={uploading ? "uploading-animation" : ""}>
                  {uploading ? (
                    <>
                      <div className="loading-spinner" style={{width: '16px', height: '16px', borderWidth: '2px'}}></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      📁 Fazer Upload
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        disabled={uploading}
                        className="hidden-input"
                      />
                    </>
                  )}
                </span>
              </label>

              {images.length > 0 && (
                <button
                  onClick={handleDeleteAllImages}
                  className="delete-all-btn"
                >
                  🗑️ Excluir Todas
                </button>
              )}

              <button
                onClick={onLogout}
                className="logout-btn"
              >
                Sair
              </button>
            </div>
          </div>
        </div>

        {/* ÁREA DE IMAGENS */}
        <div className="images-section">
          <div className="section-header">
            <h2 className="section-title">Suas Imagens</h2>
            <span className="image-count">
              {images.length} imagem{images.length !== 1 ? 'ens' : ''}
            </span>
          </div>
          
          {images.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📷</div>
              <p className="empty-state-text">Nenhuma imagem encontrada</p>
              <p className="empty-state-subtext">
                Clique em "Fazer Upload" para adicionar sua primeira imagem!
              </p>
            </div>
          ) : (
            <div className="images-grid">
              {images.map((image) => (
                <div key={image.id} className="image-card">
                  
                  <div className="image-container">
                    <img
                      src={image.data}
                      alt={image.name}
                    />
                  </div>

                  <div className="image-info">
                    <p className="image-name">{image.name}</p>
                    
                    <div className="image-meta">
                      <p>{Math.round(image.size / 1024)} KB</p>
                      <p>{new Date(image.createdAt?.toDate()).toLocaleDateString()}</p>
                    </div>
                    
                    <button
                      onClick={() => handleDeleteImage(image)}
                      className="delete-btn"
                    >
                      <span>🗑️</span>
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="info-section">
          <h3 className="info-title">💡 Como funciona:</h3>
          <ul className="info-list">
            <li>Imagens convertidas para base64 e salvas no Firestore</li>
            <li>Sem necessidade de Firebase Storage</li>
            <li>Limite de 2MB por imagem (limitação do base64)</li>
            <li>Funciona mesmo com problemas de CORS</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;