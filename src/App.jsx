// App.jsx — the root React component.
//
// This file sets up the router (navigation system) and defines which
// component to show for each URL path.
//
// We use HashRouter, which puts a # in the URL (e.g. /#/fixtures).
// The # tells the server "everything after this is handled by JavaScript",
// so static hosts like Netlify and Vercel work without any extra config.

import React from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'

import BottomNav  from './components/BottomNav.jsx'
import Home       from './pages/Home.jsx'
import Fixtures   from './pages/Fixtures.jsx'
import Results    from './pages/Results.jsx'
import Table      from './pages/Table.jsx'
import News       from './pages/News.jsx'
import Teams      from './pages/Teams.jsx'
import TeamDetail from './pages/TeamDetail.jsx'

export default function App() {
  return (
    <HashRouter>
      {/*
        The outer div is a flex column that fills the full screen height.
        The <main> grows to fill available space.
        The <BottomNav> sits fixed at the bottom (via CSS position:fixed).
        We add pb-16 (64px bottom padding) to main so the last page content
        is never hidden behind the navigation bar.
      */}
      <div className="min-h-screen bg-navy flex flex-col">
        <main className="flex-1 pb-16">
          <Routes>
            {/* Redirect the bare "/" path to "/home" */}
            <Route path="/"            element={<Navigate to="/home" replace />} />
            <Route path="/home"        element={<Home />} />
            <Route path="/fixtures"    element={<Fixtures />} />
            <Route path="/results"     element={<Results />} />
            <Route path="/table"       element={<Table />} />
            <Route path="/news"        element={<News />} />
            <Route path="/teams"       element={<Teams />} />
            {/* :teamId is a URL parameter — e.g. /teams/bath → teamId = "bath" */}
            <Route path="/teams/:teamId" element={<TeamDetail />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </HashRouter>
  )
}
