import React, { useState } from "react";
import Population from "../Component/Population";
import "./Population4.css";

function Population4() {
  const [selectedState, setSelectedState] = useState(null);
  const [search, setSearch] = useState("");

  const filteredStates = Population.filter((item) =>
    item.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5">

      {/* HEADING */}
      <h2 className="text-center fw-bold mb-2">
        📊 India Population Dashboard
      </h2>
      <p className="text-center text-muted mb-4">
        Search and explore population data of Indian States & UTs
      </p>

      {/* SEARCH */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control form-control-lg shadow-sm"
            placeholder="🔍 Search State or Union Territory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* STATE CARDS */}
      <div className="row g-4">
        {filteredStates.length > 0 ? (
          filteredStates.map((item, index) => (
            <div
              className="col-xl-3 col-lg-3 col-md-4 col-sm-6"
              key={index}
            >
              <div
                className="card h-100 shadow-sm border-0 state-card"
                data-bs-toggle="modal"
                data-bs-target="#stateModal"
                onClick={() => setSelectedState(item)}
              >
                <img
                  src={item.image}
                  alt={item.state}
                  className="card-img-top"
                  style={{ height: "160px", objectFit: "cover" }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold">{item.state}</h6>
                  <small className="text-muted">
                    Population: {item.population?.toLocaleString()}
                  </small>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h5 className="text-center text-danger mt-4">
            ❌ No state found
          </h5>
        )}
      </div>

      {/* MODAL */}
      <div className="modal fade" id="stateModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content rounded-4">

            {selectedState && (
              <>
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title fw-bold">
                    {selectedState.state}
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    data-bs-dismiss="modal"
                  ></button>
                </div>

                <div className="modal-body">
                  <img
                    src={selectedState.image}
                    alt={selectedState.state}
                    className="img-fluid rounded mb-4"
                    style={{
                      width: "100%",
                      height: "300px",
                      objectFit: "cover"
                    }}
                  />

                  <div className="row text-center">
                    <div className="col-md-6 mb-3">
                      <div className="p-3 bg-light rounded shadow-sm">
                        👥 <b>Total Population</b><br />
                        {selectedState.population?.toLocaleString()}
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <div className="p-3 bg-light rounded shadow-sm">
                        ⚖ <b>Sex Ratio</b><br />
                        {selectedState.sexRatio}
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <div className="p-3 bg-light rounded shadow-sm">
                        👨 <b>Male</b><br />
                        {selectedState.male?.toLocaleString()}
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <div className="p-3 bg-light rounded shadow-sm">
                        👩 <b>Female</b><br />
                        {selectedState.female?.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Population4;
