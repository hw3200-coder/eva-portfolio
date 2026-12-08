          margin: 48px 0;
        }

        .portfolioSection h2 {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .portfolioMediaGrid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: start;
          margin-top: 24px;
        }

        .portfolioVideoGrid {
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .portfolioMediaCard {
          margin: 0;
          overflow: hidden;
          border: 1px solid #ededed;
          border-radius: 16px;
          background: #fff;
        }

        .portfolioMediaCard img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .portfolioMediaCard video {
          display: block;
          width: 100%;
          aspect-ratio: 9 / 16;
          object-fit: contain;
          background: #111;
        }

        .portfolioExternalCaption {
          padding: 14px 16px;
          line-height: 1.5;
        }

        .portfolioImageButton {
          display: block;
          border: 0;
          padding: 0;
          background: transparent;
          cursor: zoom-in;
          width: 100%;
        }

        .portfolioMediaCard figcaption {
          padding: 14px 16px;
          font-size: 14px;
          font-weight: 500;
        }

        .portfolioDialog {
          max-width: 90vw;
          max-height: 92vh;
          padding: 0;
          border: none;
          overflow: visible;
          background: transparent;
        }

        .portfolioDialog::backdrop {
          background: rgba(0, 0, 0, 0.88);
        }

        .portfolioDialog img {
          display: block;
          max-width: 90vw;
          max-height: 85vh;
          object-fit: contain;
          border-radius: 8px;
        }

        .portfolioClose {
          position: absolute;
          right: 8px;
          top: 8px;
          border: none;
          background: white;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          font-size: 24px;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .portfolioVideoGrid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .portfolioMediaGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .portfolioHero {
            padding: 28px 24px;
          }
        }

        @media (max-width: 480px) {
          .portfolioMediaGrid {
            grid-template-columns: 1fr;
          }

          .portfolioVideoGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .portfolioVideoGrid figcaption {
            font-size: 12px;
            padding: 10px;
