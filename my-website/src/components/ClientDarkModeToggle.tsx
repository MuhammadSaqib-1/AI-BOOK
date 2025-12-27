import React, { useEffect } from 'react';
import { useColorMode } from '@docusaurus/theme-common';

const ClientDarkModeToggle = () => {
  const { colorMode, setColorMode } = useColorMode();

  useEffect(() => {
    const createDarkModeButton = () => {
      // Check if button already exists to prevent duplicates
      if (document.getElementById('scroll-dark-mode-toggle')) {
        return;
      }

      // Create button element
      const button = document.createElement('button');
      button.id = 'scroll-dark-mode-toggle';
      button.className = 'scroll-dark-mode-toggle';
      button.setAttribute('aria-label', `Switch to ${colorMode === 'light' ? 'dark' : 'light'} mode`);
      button.setAttribute('title', `Switch to ${colorMode === 'light' ? 'dark' : 'light'} mode`);

      // Style the button
      button.style.position = 'fixed';
      button.style.bottom = '100px';
      button.style.right = '20px';
      button.style.width = '50px';
      button.style.height = '50px';
      button.style.borderRadius = '50%';
      button.style.background = 'linear-gradient(135deg, #4a90e2, #6366f1)';
      button.style.border = 'none';
      button.style.color = 'white';
      button.style.cursor = 'pointer';
      button.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
      button.style.transition = 'all 0.3s ease';
      button.style.zIndex = '1000';
      button.style.display = 'none'; // Initially hidden
      button.style.alignItems = 'center';
      button.style.justifyContent = 'center';
      button.style.opacity = '0';
      button.style.visibility = 'hidden';

      // Create SVG icon
      const svgLight = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.354 15.354C19.317 15.771 18.185 16 17 16C12.029 16 8 11.971 8 7C8 5.815 8.229 4.683 8.646 3.646C5.335 4.996 3 8.207 3 12C3 16.971 7.029 21 12 21C15.793 21 19.004 18.665 20.354 15.354Z" fill="currentColor"/>
        </svg>
      `;

      const svgDark = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 1V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 21V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M1 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M21 12H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      `;

      button.innerHTML = colorMode === 'light' ? svgLight : svgDark;

      // Add click event
      button.addEventListener('click', () => {
        const newMode = colorMode === 'light' ? 'dark' : 'light';
        setColorMode(newMode);
        button.innerHTML = newMode === 'light' ? svgLight : svgDark;
      });

      // Add to body
      document.body.appendChild(button);

      // Scroll handler
      const handleScroll = () => {
        const button = document.getElementById('scroll-dark-mode-toggle');
        if (!button) return;

        if (window.scrollY > 300) {
          button.style.display = 'flex';
          button.style.opacity = '1';
          button.style.visibility = 'visible';
          button.style.transform = 'translateY(0)';
        } else {
          button.style.opacity = '0';
          button.style.visibility = 'hidden';
          button.style.transform = 'translateY(20px)';
          // Hide after transition
          setTimeout(() => {
            if (window.scrollY <= 300) {
              button.style.display = 'none';
            }
          }, 300);
        }
      };

      // Add scroll event listener
      window.addEventListener('scroll', handleScroll);

      // Initial check
      handleScroll();

      // Cleanup function
      return () => {
        window.removeEventListener('scroll', handleScroll);
        const existingButton = document.getElementById('scroll-dark-mode-toggle');
        if (existingButton) {
          existingButton.remove();
        }
      };
    };

    // Wait for the page to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', createDarkModeButton);
    } else {
      // Use setTimeout to ensure it runs after React hydration
      setTimeout(createDarkModeButton, 0);
    }
  }, [colorMode, setColorMode]);

  // This component renders nothing but runs the effect
  return null;
};

export default ClientDarkModeToggle;