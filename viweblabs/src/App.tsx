import { useEffect } from 'react'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ArticlePage } from './pages/ArticlePage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'
import { ServicesPage } from './pages/ServicesPage'

export default function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/about') return <AboutPage />
  if (path === '/services') return <ServicesPage />
  if (path === '/contact') return <ContactPage />
  if (path === '/blog') return <BlogPage />
  if (path.startsWith('/blog/')) return <ArticlePage slug={path.slice('/blog/'.length)} />
  return <HomePage />
}
