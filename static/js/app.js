class CarPriceAPI {
  static CONFIG = {
    USE_FAKE_DATA: true, // Set to false when backend is ready
    PRODUCTION_URL: "https://your-production-server.com",
    ENDPOINTS: {
      CURRENT_VALUE: "/valoractual",
      PREDICTIONS: "/predictions",
    },
  };

  static get BASE_URL() {
    return window.location.hostname === "localhost"
      ? "http://localhost:5000"
      : CarPriceAPI.CONFIG.PRODUCTION_URL;
  }

  static ENDPOINTS = {
    CURRENT_VALUE: `${CarPriceAPI.BASE_URL}${CarPriceAPI.CONFIG.ENDPOINTS.CURRENT_VALUE}`,
    PREDICTIONS: `${CarPriceAPI.BASE_URL}${CarPriceAPI.CONFIG.ENDPOINTS.PREDICTIONS}`,
  };

  static generateFakeCurrentValue(carData) {
    const baseValue =
      12000 + (carData.model_year - 2000) * 500 - carData.age * 800;
    const fuelBonus =
      { Electric: 3000, Hybrid: 1500, Gasoline: 0, Diesel: -500 }[
        carData.fuel_type
      ] || 0;
    return {
      current_market_value: Math.max(baseValue + fuelBonus, 5000),
      timestamp: new Date().toISOString(),
      car_details: carData,
    };
  }

  static generateFakePrediction(carData) {
    const predictedPrice =
      15000 + (carData.model_year - 2000) * 600 - carData.age * 900;
    return {
      predicted_price: Math.max(predictedPrice, 8000),
      input_features: carData,
      model: "demo_ml_model",
    };
  }

  static ELEMENTS = {
    CURRENT_VALUE: "currentValue",
    PREDICTIONS: "predictions",
  };

  static getFormData() {
    const fields = [
      "model_year",
      "age",
      "fuel_type",
      "transmission",
      "clean_title",
    ];
    return fields.reduce((data, field) => {
      const element = document.getElementById(field);
      data[field] = ["model_year", "age"].includes(field)
        ? parseInt(element.value)
        : element.value;
      return data;
    }, {});
  }

  static async makeRequest(endpoint, data) {
    if (CarPriceAPI.CONFIG.USE_FAKE_DATA) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (endpoint.includes("/valoractual")) {
        return CarPriceAPI.generateFakeCurrentValue(data);
      } else if (endpoint.includes("/predictions")) {
        return CarPriceAPI.generateFakePrediction(data);
      }
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static updateElement(elementId, content) {
    const element = document.getElementById(elementId);
    if (element) element.innerHTML = content;
  }

  static formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  }

  static renderCurrentValue(data) {
    const featureMap = {
      model_year: { icon: '📆', label: 'Year' },
      age: { icon: '⏳', label: 'Age' },
      fuel_type: { icon: '⛽', label: 'Fuel' },
      transmission: { icon: '⚙️', label: 'Transmission' },
      clean_title: { icon: '📋', label: 'Title' }
    };

    const vehicleSpecs = Object.entries(data.car_details)
      .map(([k, v]) => {
        const spec = featureMap[k] || { icon: '•', label: k };
        return `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 4px 10px; margin: 1px 0; background: linear-gradient(135deg, #f8f9fa, #e9ecef); border-radius: 6px; border-left: 3px solid #667eea;">
            <span style="font-size: 12px; color: #495057;"><strong>${spec.icon} ${spec.label}</strong></span>
            <span style="font-size: 16px; font-weight: 400; font-style: italic; color: #667eea; font-family: 'Georgia', serif;">${v}</span>
          </div>
        `;
      })
      .join('');

    return `
            <div class="fade-in" style="background: linear-gradient(135deg, #ffffff, #f8f9fa); border-radius: 12px; padding: 15px; border: 1px solid #e9ecef; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                <div style="text-align: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 2px solid #e9ecef;">
                    <div style="font-size: 14px; color: #6c757d; margin-bottom: 2px;">💲 Current Value</div>
                    <div style="font-size: 28px; font-weight: 700; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">${this.formatCurrency(data.current_market_value)}</div>
                </div>
                <div style="margin-bottom: 8px;">
                    <div style="font-size: 13px; font-weight: 600; color: #495057; margin-bottom: 6px; text-align: center;">Vehicle Analysis</div>
                    ${vehicleSpecs}
                </div>
                <div style="text-align: center; padding-top: 6px; border-top: 1px solid #e9ecef;">
                    <span style="font-size: 11px; color: #6c757d; background: #f8f9fa; padding: 3px 6px; border-radius: 10px;">📅 ${new Date(data.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
            </div>
        `;
  }

  static renderPrediction(data) {
    const featureMap = {
      model_year: { icon: '📆', label: 'Year' },
      age: { icon: '⏳', label: 'Age' },
      fuel_type: { icon: '⛽', label: 'Fuel' },
      transmission: { icon: '⚙️', label: 'Transmission' },
      clean_title: { icon: '📋', label: 'Title' }
    };

    const vehicleSpecs = Object.entries(data.input_features)
      .map(([k, v]) => {
        const spec = featureMap[k] || { icon: '•', label: k };
        return `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 4px 10px; margin: 1px 0; background: linear-gradient(135deg, #f8f9fa, #e9ecef); border-radius: 6px; border-left: 3px solid #667eea;">
            <span style="font-size: 12px; color: #495057;"><strong>${spec.icon} ${spec.label}</strong></span>
            <span style="font-size: 16px; font-weight: 400; font-style: italic; color: #667eea; font-family: 'Georgia', serif;">${v}</span>
          </div>
        `;
      })
      .join('');

    return `
            <div class="fade-in" style="background: linear-gradient(135deg, #ffffff, #f8f9fa); border-radius: 12px; padding: 15px; border: 1px solid #e9ecef; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                <div style="text-align: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 2px solid #e9ecef;">
                    <div style="font-size: 14px; color: #6c757d; margin-bottom: 2px;">🤖 AI Prediction</div>
                    <div style="font-size: 28px; font-weight: 700; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">${this.formatCurrency(data.predicted_price)}</div>
                </div>
                <div style="margin-bottom: 8px;">
                    <div style="font-size: 13px; font-weight: 600; color: #495057; margin-bottom: 6px; text-align: center;">Vehicle Analysis</div>
                    ${vehicleSpecs}
                </div>
                <div style="text-align: center; padding-top: 6px; border-top: 1px solid #e9ecef;">
                    <span style="font-size: 11px; color: #6c757d; background: #f8f9fa; padding: 3px 6px; border-radius: 10px;">🔬 ${data.model}</span>
                </div>
            </div>
        `;
  }

  static handleError(elementId, error) {
    console.error("API Error:", error);
    this.updateElement(elementId, `<strong>Error:</strong> ${error.message}`);
  }
}

async function getCurrentValue() {
  try {
    const carData = CarPriceAPI.getFormData();
    const response = await CarPriceAPI.makeRequest(
      CarPriceAPI.ENDPOINTS.CURRENT_VALUE,
      carData
    );

    const content = response.error
      ? `<strong>Error:</strong> ${response.error}`
      : CarPriceAPI.renderCurrentValue(response);

    CarPriceAPI.updateElement(CarPriceAPI.ELEMENTS.CURRENT_VALUE, content);
  } catch (error) {
    CarPriceAPI.handleError(CarPriceAPI.ELEMENTS.CURRENT_VALUE, error);
  }
}

async function getPredictions() {
  try {
    const carData = CarPriceAPI.getFormData();

    const response = await CarPriceAPI.makeRequest(
      CarPriceAPI.ENDPOINTS.PREDICTIONS,
      carData
    );

    const content = response.error
      ? `<strong>Error:</strong> ${response.error}`
      : CarPriceAPI.renderPrediction(response);

    CarPriceAPI.updateElement(CarPriceAPI.ELEMENTS.PREDICTIONS, content);
  } catch (error) {
    CarPriceAPI.handleError(CarPriceAPI.ELEMENTS.PREDICTIONS, error);
  }
}
