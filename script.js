function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("hide");
}


const salesTrend = new Chart(document.getElementById('salesTrend'), {
  type: 'line',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets: [{
      label: 'Sales',
      data: [0,0,0,0,0,11100,204300],
      borderColor: '#4a6076',
      backgroundColor: 'rgba(74, 96, 118, 0.2)',
      fill: true
    }]
  }
});

const topProducts = new Chart(document.getElementById('topProducts'), {
  type: 'bar',
  data: {
    labels: ['Product A','Product B','Product C'],
    datasets: [{
      label: 'Qty Sold',
      data: [320, 150, 12],
      backgroundColor: '#4a6076'
    }]
  }
});

const salesByCustomer = new Chart(document.getElementById('salesByCustomer'), {
  type: 'pie',
  data: {
    labels: ['rafay','ali','Great palshyia','hafeez','ahmed'],
    datasets: [{
      data: [70, 15, 5, 5, 5],
      backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#9b59b6','#2ecc71']
    }]
  }
});

const stockLevel = new Chart(document.getElementById('stockLevel'), {
  type: 'bar',
  data: {
    labels: ['Polythene','Product B','Product C','Product D','Product E'],
    datasets: [{
      label: 'Stock Qty',
      data: [300, 300, 200, 0, 0],
      backgroundColor: '#f39c12'
    }]
  }
});

